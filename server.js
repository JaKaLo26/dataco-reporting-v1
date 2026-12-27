import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCsv, catalog, report, dimensions } from './lib/report.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataPath = process.env.DATACO_CSV || path.join(root, 'data', 'DataCoSupplyChainDataset.csv');
const demoPath = path.join(root, 'demo', 'synthetic.csv');
let data, loadError = null;
const selectedPath = process.env.DATACO_CSV ? dataPath : (fs.existsSync(dataPath) ? dataPath : demoPath);
try { data = loadCsv(selectedPath, path.resolve(selectedPath) === path.resolve(demoPath)); }
catch (error) { loadError = error.message; }
const port = Number(process.env.PORT || 3000);
const orderDimensions = data ? Object.keys(dimensions).filter(id => { try { report(data, 'orders', id); return true; } catch { return false; } }) : [];

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' });
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}

http.createServer((req, res) => {
  if (req.method !== 'GET') return send(res, 405, { error: 'Nur GET erlaubt.' });
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/') return send(res, 200, fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8'), 'text/html; charset=utf-8');
  if (url.pathname === '/app.js') return send(res, 200, fs.readFileSync(path.join(root, 'public', 'app.js'), 'utf8'), 'text/javascript; charset=utf-8');
  if (url.pathname === '/style.css') return send(res, 200, fs.readFileSync(path.join(root, 'public', 'style.css'), 'utf8'), 'text/css; charset=utf-8');
  if (url.pathname === '/api/meta') {
    if (!data) return send(res, 503, { error: loadError });
    return send(res, 200, { demo: data.demo, rows: data.rows.length, loadedAt: data.loadedAt,
      kpis: catalog(data), dimensions: Object.entries(dimensions).map(([id,label]) => ({ id, label, available: data.headers.includes({mode:'Shipping Mode',market:'Market',region:'Order Region',department:'Department Name',category:'Category Name'}[id]) })),
      orderDimensions, orderStatusFilterAvailable: data.headers.includes('Order Status'),
      filters: { mode: [...new Set(data.rows.map(r => r.mode).filter(Boolean))].sort(), market: [...new Set(data.rows.map(r => r.market).filter(Boolean))].sort(),
        year: [...new Set(data.rows.map(r => r.orderDate.match(/\b\d{4}\b/)?.[0]).filter(Boolean))].sort() } });
  }
  if (url.pathname === '/api/report') {
    if (!data) return send(res, 503, { error: loadError });
    try { return send(res, 200, report(data, url.searchParams.get('kpi'), url.searchParams.get('dimension'), { mode: url.searchParams.get('mode') || '', market: url.searchParams.get('market') || '', year: url.searchParams.get('year') || '', orderStatus: url.searchParams.get('orderStatus') || '' })); }
    catch (error) { return send(res, 400, { error: error.message }); }
  }
  return send(res, 404, { error: 'Nicht gefunden.' });
}).listen(port, '127.0.0.1', () => console.log(`DataCo Reporting: http://127.0.0.1:${port} (${!data ? 'Datenfehler' : data.demo ? 'Demo' : 'DataCo'})`));
