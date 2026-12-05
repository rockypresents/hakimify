/**
 * Antigravity Aux Pane Sidecar entry for Hakimify (Make ur Gemini Hakimi).
 * Zero MCP tool definitions (0 extra prompt tokens).
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { createPillController } from './cdp-pill.mjs';
import {
  getStatusSnapshot,
  loadState,
  renderGeminiAppPrompt,
  saveState,
  syncHarnesses,
} from './hakimi-ctl.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const UI_PATH = join(__dirname, 'ui.html');

if (process.argv.includes('--self-test')) {
  if (!existsSync(UI_PATH)) {
    console.error('Missing ui.html');
    process.exit(1);
  }
  const snap = getStatusSnapshot();
  console.log(
    `SELF_TEST_OK intensity=${snap.state.intensity} cat=${snap.state.catFlavor} bytes=${snap.metrics.bytes} tokens=${snap.metrics.approxTokens}`
  );
  process.exit(0);
}

const { Response, SidecarApp } = await import('sidecar_sdk');
const app = new SidecarApp();

let pillCtrl = null;

function fullSnapshot() {
  const snap = getStatusSnapshot();
  return {
    ...snap,
    cdp: pillCtrl
      ? pillCtrl.getStatus()
      : { cdpConnected: false, targetsMounted: 0, port: null, reason: 'disabled' },
  };
}

pillCtrl = createPillController();

app.page(
  '/',
  () =>
    new Response(readFileSync(UI_PATH, 'utf-8'), {
      contentType: 'text/html; charset=utf-8',
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    })
);

app.api('/api/state', () => fullSnapshot(), 'GET');

app.api(
  '/api/gemini-app-prompt',
  () => ({
    prompt: renderGeminiAppPrompt(loadState()),
  }),
  'GET'
);

app.api('/api/cdp/recheck', async () => {
  await pillCtrl.reconcile();
  return fullSnapshot();
});

app.api('/api/update', async (data) => {
  const next = saveState({ ...loadState(), ...(data || {}) });
  syncHarnesses(next);
  const snap = fullSnapshot();
  await pillCtrl.pushSnapshotToAll(snap).catch(() => {});
  return fullSnapshot();
});

app.api('/api/sync', async (data) => {
  const cur = saveState(loadState());
  const targets = Array.isArray(data?.targets) ? data.targets : null;
  syncHarnesses(cur, { targets });
  const snap = fullSnapshot();
  await pillCtrl.pushSnapshotToAll(snap).catch(() => {});
  return fullSnapshot();
});

await app.run();
pillCtrl.start();

const shutdown = async () => {
  await pillCtrl.stop({ removeUi: true }).catch(() => {});
  await app.close().catch(() => {});
  process.exit(0);
};

process.on('SIGINT', () => { void shutdown(); });
process.on('SIGTERM', () => { void shutdown(); });
