const $ = id => document.getElementById(id);
let meta;
const nf = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 });
const pct = n => n === null ? '—' : `${nf.format(n)} %`;
function option(value, label) { const el = document.createElement('option'); el.value = value; el.textContent = label; return el; }
function put(id, value) { $(id).textContent = value; }
function term(label, value) { const dt=document.createElement('dt'), dd=document.createElement('dd'); dt.textContent=label; dd.textContent=value; $('provenance').append(dt,dd); }
async function update() {
  for (const opt of $('dimension').options) opt.disabled = $('kpi').value === 'orders' && !meta.orderDimensions.includes(opt.value);
  if ($('dimension').selectedOptions[0]?.disabled) $('dimension').value = meta.orderDimensions[0];
  const params = new URLSearchParams({ kpi:$('kpi').value, dimension:$('dimension').value, year:$('year').value, mode:$('mode').value, market:$('market').value, orderStatus:$('orderStatus').value });
  const response = await fetch(`/api/report?${params}`), result = await response.json();
  $('error').hidden = response.ok;
  if (!response.ok) { put('error', result.error); return; }
  const { kpi, source, parts } = result;
  put('title', kpi.label); put('formula', `${kpi.method}${kpi.scope ? ` · ${kpi.scope}` : ''}`); put('value', result.result === null ? '—' : `${nf.format(result.result)} ${kpi.unit === '%' ? '%' : kpi.unit}`);
  put('basis', result.contributionBasis);
  $('chart').replaceChildren();
  for (const part of parts) {
    const row=document.createElement('div'); row.className='barrow';
    const label=document.createElement('span'); label.className='barlabel'; label.title=part.value; label.textContent=part.value;
    const track=document.createElement('div'); track.className='bartrack'; const bar=document.createElement('div'); bar.className='bar'; bar.style.width=`${Math.max(0, Math.min(100, part.contributionPercent || 0))}%`; track.append(bar);
    const value=document.createElement('span'); value.className='barvalue'; value.textContent=pct(part.contributionPercent);
    const detail=document.createElement('small'); detail.textContent=`Gruppenwert ${part.result === null ? '—' : nf.format(part.result)} ${kpi.unit}`;
    const technical=document.createElement('span'); technical.className='technical'; technical.hidden=!$('showDetails').checked;
    technical.textContent=` · Zähler ${nf.format(part.n)} · Nenner ${nf.format(part.d)} · ${nf.format(part.rows)} Zeilen`;
    detail.append(technical);
    row.append(label,track,value,detail); $('chart').append(row);
  }
  if (!parts.length) put('chart', 'Keine Daten für diese Filter.');
  $('provenance').replaceChildren();
  term('Datei', source.file + (source.demo ? ' (synthetisch)' : ''));
  term('Quellzeilen', `${nf.format(source.rows)} insgesamt · ${nf.format(result.filteredRows)} nach Filter · ${nf.format(result.validRows)} gültig`);
  term('Verwendete Spalten', source.columns.join(', '));
  term('Gruppierung', `${result.dimension.label} (${result.dimension.column})`);
  if (kpi.scope) term('Einordnung', kpi.scope);
  term('Filter', `Jahr: ${result.filter.year || 'alle'} · Versandart: ${result.filter.mode || 'alle'} · Markt: ${result.filter.market || 'alle'} · Bestellstatus: ${result.filter.orderStatus === 'closed' ? 'COMPLETE/CLOSED' : 'alle'}`);
  if (result.filter.orderStatus === 'closed') term('Durch Bestellstatus ausgeschlossen', `${nf.format(result.excludedByOrderStatus)} Positionen`);
  term('Eingelesen', new Date(source.loadedAt).toLocaleString('de-DE'));
  put('calculation', `${kpi.method}. Zähler: ${nf.format(result.numerator)}; Nenner: ${nf.format(result.denominator)}. Die Beiträge summieren sich bei positivem Zähler zu 100 %.`);
}
async function init() {
  const response=await fetch('/api/meta'); meta=await response.json();
  if (!response.ok) { $('error').hidden=false; put('error',meta.error); return; }
  put('status',`${meta.demo ? 'Demo-Daten' : 'DataCo-Daten'} · ${nf.format(meta.rows)} Zeilen`); $('status').classList.toggle('demo',meta.demo);
  for (const k of meta.kpis.filter(x=>x.available)) { $('kpi').append(option(k.id,k.label)); $('kpi-list').append(option(k.label,k.label)); }
  for (const d of meta.dimensions.filter(x=>x.available)) $('dimension').append(option(d.id,d.label));
  $('year').append(option('','Alle')); $('mode').append(option('','Alle')); $('market').append(option('','Alle'));
  $('orderStatus').append(option('', 'Alle Bestellstatus'));
  if (meta.orderStatusFilterAvailable) $('orderStatus').append(option('closed', 'Nur COMPLETE/CLOSED'));
  else $('orderStatus').disabled = true;
  for (const value of meta.filters.year) $('year').append(option(value,value));
  for (const value of meta.filters.mode) $('mode').append(option(value,value));
  for (const value of meta.filters.market) $('market').append(option(value,value));
  $('kpi').value='lateRate';
  $('showDetails').addEventListener('change',()=>{ for (const el of document.querySelectorAll('.technical')) el.hidden=!$('showDetails').checked; });
  for (const id of ['kpi','dimension','year','mode','market','orderStatus']) $(id).addEventListener('change',()=>update().catch(showError));
  $('search').addEventListener('input',()=>{const q=$('search').value.trim().toLocaleLowerCase('de'); if (!q) return; const match=meta.kpis.find(k=>k.available && [k.label,...(k.aliases||[])].some(label=>label.toLocaleLowerCase('de').includes(q))); if(match){$('kpi').value=match.id;update().catch(showError);}});
  await update();
}
function showError(e){ $('error').hidden=false; put('error',e.message); }
init().catch(showError);
