import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

test('HTTP-API liefert Metadaten und nachvollziehbare KPI', async () => {
  const port = 31000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, PORT: String(port), DATACO_CSV: path.join(root, 'demo', 'synthetic.csv') } });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Serverstart überschritten')), 10000);
      child.stdout.once('data', () => { clearTimeout(timer); resolve(); });
      child.once('error', reject);
      child.once('exit', code => reject(new Error(`Server beendet: ${code}`)));
    });
    const meta = await (await fetch(`http://127.0.0.1:${port}/api/meta`)).json();
    assert.equal(meta.rows, 6);
    assert.equal(meta.kpis.length, 8);
    const response = await fetch(`http://127.0.0.1:${port}/api/report?kpi=lateRate&dimension=market&year=2020`);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.result, 60);
    assert.equal(body.source.file, 'synthetic.csv');
    assert.equal(body.source.columns.includes('order date (DateOrders)'), true);
    assert.ok(Math.abs(body.parts.reduce((n,x) => n + x.contributionPercent, 0) - 100) < 1e-10);
    const closedResponse = await fetch(`http://127.0.0.1:${port}/api/report?kpi=orders&dimension=market&orderStatus=closed`);
    assert.equal(closedResponse.status, 200);
    const closed = await closedResponse.json();
    assert.equal(closed.result, 2);
    assert.equal(closed.excludedByOrderStatus, 3);
  } finally { child.kill(); }
});

test('Explizit fehlende CSV führt zu Fehler statt Demo-Fallback', async () => {
  const port = 41000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, PORT: String(port), DATACO_CSV: path.join(root, 'data', 'nicht-vorhanden.csv') } });
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Serverstart überschritten')), 10000);
      child.stdout.once('data', () => { clearTimeout(timer); resolve(); });
      child.once('error', reject);
      child.once('exit', code => reject(new Error(`Server beendet: ${code}`)));
    });
    const response = await fetch(`http://127.0.0.1:${port}/api/meta`);
    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /ENOENT/);
  } finally { child.kill(); }
});
