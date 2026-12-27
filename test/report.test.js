import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCsv, loadCsv, report, catalog } from '../lib/report.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const data = loadCsv(path.join(root, 'demo', 'synthetic.csv'), true);

test('CSV verarbeitet Anführungszeichen, Kommas und Zeilenumbrüche', () => {
  assert.deepEqual(parseCsv('A,B\r\n"eins, zwei","Zeile 1\nZeile 2"\r\n'), [['A','B'],['eins, zwei','Zeile 1\nZeile 2']]);
});

test('KPI-Katalog ist mit Demo-Spalten verfügbar', () => {
  assert.equal(catalog(data).filter(x => x.available).length, 8);
});

test('Sales vor Rabatt und Beiträge stimmen exakt', () => {
  const r = report(data, 'sales', 'market');
  assert.equal(r.result, 610);
  assert.equal(r.parts.find(x => x.value === 'Europe').n, 410);
  assert.ok(Math.abs(r.parts.reduce((n,x) => n + x.contributionPercent, 0) - 100) < 1e-10);
});

test('Verspätungsquote schließt stornierte Positionen aus', () => {
  const r = report(data, 'lateRate', 'market');
  assert.equal(r.numerator, 3);
  assert.equal(r.denominator, 5);
  assert.equal(r.result, 60);
  assert.equal(r.parts.find(x => x.value === 'Europe').contributionPercent, 2/3*100);
});

test('Versanddauer schließt stornierte Positionen aus', () => {
  const r = report(data, 'actualDays', 'market');
  assert.equal(r.numerator, 21);
  assert.equal(r.denominator, 5);
  assert.equal(r.result, 4.2);
});

test('Bestellungen werden je Gruppe nur einmal gezählt', () => {
  const r = report(data, 'orders', 'mode');
  assert.equal(r.result, 5);
  assert.equal(r.parts.find(x => x.value === 'Standard Class').n, 2);
});

test('Filter begrenzen Ergebnis und Herkunftsmenge', () => {
  const r = report(data, 'sales', 'market', { mode: 'Second Class' });
  assert.equal(r.result, 180);
  assert.equal(r.filteredRows, 2);
});

test('Mehrfachzuordnung einer Bestellung wird nicht als additive Aufteilung ausgegeben', () => {
  const changed = { ...data, rows: data.rows.map(r => ({ ...r })) };
  changed.rows[1].market = 'Pacific Asia';
  assert.throws(() => report(changed, 'orders', 'market'), /mehrere Werte/);
});
