import fs from 'node:fs';
import path from 'node:path';

export const columns = {
  orderId: 'Order Id', orderStatus: 'Order Status', sales: 'Sales', quantity: 'Order Item Quantity',
  late: 'Late_delivery_risk', deliveryStatus: 'Delivery Status', actualDays: 'Days for shipping (real)',
  plannedDays: 'Days for shipment (scheduled)', discount: 'Order Item Discount',
  market: 'Market', mode: 'Shipping Mode', region: 'Order Region',
  department: 'Department Name', category: 'Category Name',
  orderDate: 'order date (DateOrders)'
};

export const dimensions = {
  mode: 'Versandart', market: 'Markt', region: 'Bestellregion',
  department: 'Abteilung', category: 'Kategorie'
};

export const kpis = {
  positions: { label: 'Auftragspositionen', unit: 'Positionen', source: ['Order Item Id'], method: 'Anzahl Datenzeilen', kind: 'count' },
  orders: { label: 'Bestellungen', unit: 'Bestellungen', source: [columns.orderId], method: 'Anzahl unterschiedlicher Order Id', kind: 'unique' },
  sales: { label: 'Sales vor Rabatt', aliases: ['Umsatz', 'Verkaufswert'], unit: '€', source: [columns.sales], method: 'Summe Sales', scope: 'EUR als Projektannahme, nicht durch Quelldaten belegt; Bestellstatus gemäß Auswahl; kein nachgewiesener realisierter Umsatz', kind: 'sum', field: 'sales' },
  quantity: { label: 'Positionsmenge', aliases: ['Stückzahl', 'Verkaufte Stückzahl'], unit: 'Stück', source: [columns.quantity], method: 'Summe Order Item Quantity', scope: 'Bestellstatus gemäß Auswahl', kind: 'sum', field: 'quantity' },
  discount: { label: 'Rabattvolumen', unit: '€', source: [columns.discount], method: 'Summe Order Item Discount', scope: 'EUR als Projektannahme, nicht durch Quelldaten belegt; Bestellstatus gemäß Auswahl', kind: 'sum', field: 'discount' },
  lateRate: { label: 'Verspätungsquote', unit: '%', source: [columns.late, columns.deliveryStatus], method: 'Late_delivery_risk = 1 / gültige, nicht stornierte Positionen', scope: 'Bestellstatus gemäß Auswahl', kind: 'rate', field: 'late' },
  actualDays: { label: 'Mittlere tatsächliche Versanddauer', unit: 'Tage', source: [columns.actualDays, columns.deliveryStatus], method: 'Summe tatsächliche Tage / gültige, nicht stornierte Positionen', kind: 'average', field: 'actualDays' },
  plannedDays: { label: 'Mittlere geplante Versanddauer', unit: 'Tage', source: [columns.plannedDays, columns.deliveryStatus], method: 'Summe geplante Tage / gültige, nicht stornierte Positionen', kind: 'average', field: 'plannedDays' }
};

export function parseCsv(text) {
  const rows = []; let row = [], cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some(v => v !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  if (quoted) throw new Error('CSV enthält ein nicht geschlossenes Anführungszeichen.');
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function numeric(value) {
  if (value === undefined || value === null || String(value).trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function loadCsv(path, demo = false) {
  const bytes = fs.readFileSync(path);
  if (bytes.length > 250 * 1024 * 1024) throw new Error('CSV größer als 250 MB.');
  const utf8 = new TextDecoder('utf-8').decode(bytes);
  const text = utf8.includes('\uFFFD') ? new TextDecoder('windows-1252').decode(bytes) : utf8;
  const parsed = parseCsv(text);
  if (!parsed.length) throw new Error('CSV ist leer.');
  const headers = parsed.shift().map(x => x.trim());
  if (!headers.includes(columns.orderId)) throw new Error('Keine DataCo-Datei: Spalte Order Id fehlt.');
  const indices = Object.fromEntries(Object.entries(columns).map(([key, name]) => [key, headers.indexOf(name)]));
  const rows = parsed.map((raw, i) => {
    const row = { sourceRow: i + 2 };
    for (const [key, index] of Object.entries(indices)) row[key] = index >= 0 ? raw[index] ?? '' : '';
    for (const key of ['sales','quantity','late','actualDays','plannedDays','discount']) row[key] = numeric(row[key]);
    return row;
  });
  return { rows, headers, path, demo, loadedAt: new Date().toISOString() };
}

export function catalog(data) {
  return Object.entries(kpis).map(([id, kpi]) => ({ id, ...kpi, available: kpi.source.every(x => data.headers.includes(x)) }));
}

function contribution(row, kpi) {
  if ((kpi.kind === 'rate' || kpi.kind === 'average') && row.deliveryStatus === 'Shipping canceled') return { n: 0, d: 0 };
  if (kpi.kind === 'count') return { n: 1, d: 1 };
  if (kpi.kind === 'sum' || kpi.kind === 'average') {
    const v = row[kpi.field]; return v === null ? { n: 0, d: 0 } : { n: v, d: 1 };
  }
  if (kpi.kind === 'rate') {
    const v = row[kpi.field]; return v === 0 || v === 1 ? { n: v, d: 1 } : { n: 0, d: 0 };
  }
  return { n: 0, d: 0 };
}

export function report(data, kpiId, dimensionId, filter = {}) {
  const kpi = kpis[kpiId], dimension = dimensions[dimensionId];
  if (!kpi || !dimension) throw new Error('Unbekannte KPI oder Gruppierung.');
  const missing = kpi.source.filter(x => !data.headers.includes(x));
  if (missing.length) throw new Error(`Benötigte Spalte fehlt: ${missing.join(', ')}`);
  if (!data.headers.includes(columns[dimensionId])) throw new Error(`Gruppierungsspalte fehlt: ${columns[dimensionId]}`);
  if (filter.orderStatus && filter.orderStatus !== 'closed') throw new Error('Unbekannter Bestellstatus-Filter.');
  if (filter.orderStatus === 'closed' && !data.headers.includes(columns.orderStatus)) throw new Error(`Benötigte Spalte fehlt: ${columns.orderStatus}`);
  const baseRows = data.rows.filter(row => (!filter.mode || row.mode === filter.mode) && (!filter.market || row.market === filter.market)
    && (!filter.year || row.orderDate.match(/\b\d{4}\b/)?.[0] === filter.year));
  const rows = filter.orderStatus === 'closed'
    ? baseRows.filter(row => row.orderStatus === 'COMPLETE' || row.orderStatus === 'CLOSED')
    : baseRows;
  const groups = new Map(), orderGroups = new Map();
  let totalN = 0, totalD = 0, valid = 0;
  for (const row of rows) {
    const value = String(row[dimensionId] || '(leer)');
    if (!groups.has(value)) groups.set(value, { value, n: 0, d: 0, rows: 0 });
    const group = groups.get(value); group.rows++;
    if (kpi.kind === 'unique') {
      if (!row.orderId) continue;
      if (orderGroups.has(row.orderId) && orderGroups.get(row.orderId) !== value) {
        throw new Error('Bestellungen haben mehrere Werte in dieser Gruppierung. Bitte eine andere Gruppierung wählen.');
      }
      if (orderGroups.has(row.orderId)) continue;
      orderGroups.set(row.orderId, value);
      group.n++; group.d++; totalN++; totalD++; valid++;
    } else {
      const { n, d } = contribution(row, kpi);
      group.n += n; group.d += d; totalN += n; totalD += d; valid += d;
    }
  }
  const result = kpi.kind === 'rate' ? (totalD ? totalN / totalD * 100 : null)
    : kpi.kind === 'average' ? (totalD ? totalN / totalD : null) : totalN;
  const parts = [...groups.values()].map(g => ({
    ...g,
    result: kpi.kind === 'rate' ? (g.d ? g.n / g.d * 100 : null)
      : kpi.kind === 'average' ? (g.d ? g.n / g.d : null) : g.n,
    contributionPercent: totalN === 0 ? null : g.n / totalN * 100
  })).sort((a,b) => b.n - a.n);
  return {
    kpi: { id: kpiId, ...kpi }, dimension: { id: dimensionId, label: dimension, column: columns[dimensionId] },
    result, numerator: totalN, denominator: totalD, validRows: valid, filteredRows: rows.length,
    excludedByOrderStatus: baseRows.length - rows.length,
    parts, contributionBasis: kpi.kind === 'rate' ? 'Anteil an allen verspäteten Positionen; kein Einfluss auf die Quote'
      : kpi.kind === 'average' ? 'Anteil an der gesamten Tagessumme; Gruppengröße wirkt mit' : `Anteil an ${kpi.label}`,
    source: { file: path.basename(data.path), rows: data.rows.length,
      columns: [...new Set([...kpi.source, columns[dimensionId], ...(filter.mode ? [columns.mode] : []), ...(filter.market ? [columns.market] : []), ...(filter.year ? [columns.orderDate] : []), ...(filter.orderStatus ? [columns.orderStatus] : [])])],
      loadedAt: data.loadedAt, demo: data.demo }, filter
  };
}
