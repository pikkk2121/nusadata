// NusaData — page renderers. Each view is a function of the figures in
// data.js and returns the HTML for one hash route. Charts come from charts.js.

import {
  HEADLINE, GROWTH, INFLATION, POVERTY, UNEMPLOYMENT, POPULATION, AGE,
  PROVINCES, ISLANDS, SECTORS, EXPENDITURE, TRADE, PARTNERS, UMP, SOCIETY,
  SOURCES, META,
} from './data.js';
import { barChart, lineChart, donutChart, hbarChart } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function card(f) {
  return `<article class="card">
    <h3>${esc(f.label)}</h3>
    <p class="big">${esc(f.value)}</p>
    <p class="sub">${esc(f.detail)}</p>
    <p class="src">${esc(f.year)} · ${esc(f.source)}</p>
  </article>`;
}

function section(title, intro, body) {
  return `<section class="block"><h2>${esc(title)}</h2><p class="intro">${esc(intro)}</p>${body}</section>`;
}

export function overviewView() {
  const cards = HEADLINE.map(card).join('');
  const rows = [...HEADLINE, ...SOCIETY].map((f) => `<tr>
    <td>${esc(f.label)}</td><td class="num">${esc(f.value)}</td>
    <td>${esc(f.year)}</td><td>${esc(f.source)}</td></tr>`).join('');
  return `
  <header class="hero">
    <p class="kicker">Republik Indonesia · 38 provinces · 17,000+ islands</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The headline figures for the world's fourth most populous country and Southeast Asia's largest economy — each with its year and its source, checked 28–29 November 2026.</p>
  </header>
  <div class="grid">${cards}</div>
  ${section('Growth, quarter by quarter', 'Real GDP growth has held above 5% through 2026 — 5.61% in Q1, 5.29% in Q2 and 5.47% in Q3, after 5.11% for the whole of 2025.',
    `<div class="chartbox" data-chart="growth"></div>
     <div class="toggle" role="group" aria-label="Chart type">
       <button type="button" data-growth="bar" class="on">Bars</button>
       <button type="button" data-growth="line">Line</button>
     </div>
     <p class="src">Source: BPS (Statistics Indonesia), Q1 2025–Q3 2026, year on year.</p>`)}
  ${section('Prices: inflation', 'Consumer-price inflation, year on year, by month in 2026. It peaked at 4.76% in February, then eased to 3.23% in October — inside Bank Indonesia’s 2.5±1% target band.',
    `<div class="chartbox" data-chart="inflation"></div>
     <p class="src">Source: BPS, January–October 2026.</p>`)}
  ${section('Where people live', 'More than half of all Indonesians live on Java. West Java alone holds 50.8 million people — more than Spain.',
    `<div class="chartbox" data-chart="provinces"></div>
     <p class="src">Source: BPS, mid-2025 provincial projections.</p>`)}
  ${section('Find an indicator', 'Search every headline figure on this site. Type a word — try “poverty”, “internet” or “wage”.',
    `<label class="search"><span>Search indicators</span>
     <input id="indicator-search" type="search" placeholder="e.g. unemployment, exports, literacy" autocomplete="off"></label>
    <p class="src" id="indicator-count" aria-live="polite"></p>
    <div class="tablewrap"><table class="data" id="indicator-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="empty" id="indicator-empty" hidden>No indicator matches that search.</p>`)}
  <p class="fine">${esc(META.checked)}. ${esc(META.note)}</p>`;
}

export function economyView() {
  const sectorList = SECTORS.map((d) => `<li><span class="dot" style="background:${['#0e5a52', '#d98a1f', '#7ba7a0', '#c9a86a'][SECTORS.indexOf(d)]}"></span>${esc(d.name)} — <strong>${d.value}%</strong></li>`).join('');
  const expRows = EXPENDITURE.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.value > 0 ? '' : '−'}${Math.abs(d.value)}%</td></tr>`).join('');
  return `
  <header class="hero"><p class="kicker">Economy</p>
    <h1>A US$1.45 trillion economy</h1>
    <p class="lede">Indonesia is the 16th largest economy in the world by nominal GDP and the 7th by purchasing power parity (about US$4.10 trillion in 2024). Growth has held above 5% a year, reaching 5.47% in the third quarter of 2026.</p>
  </header>
  <div class="grid">
    ${card({ label: 'GDP (nominal)', value: 'US$1.45T', detail: 'Rp23,821 trillion', year: '2025', source: 'BPS / IMF' })}
    ${card({ label: 'GDP per capita', value: 'US$5,083', detail: 'Rp83.7 million', year: '2025', source: 'BPS' })}
    ${card({ label: 'GDP (PPP)', value: 'US$4.10T', detail: '7th largest in the world', year: '2024', source: 'World Bank' })}
    ${card({ label: 'GDP growth', value: '5.47%', detail: 'Up from 5.29% in Q2 2026', year: 'Q3 2026', source: 'BPS' })}
  </div>
  ${section('Growth, quarter by quarter', 'Real GDP growth, year on year, by quarter. It accelerated to 5.61% in Q1 2026, then 5.29% in Q2 and 5.47% in Q3; the whole of 2025 grew 5.11%.',
    `<div class="chartbox" data-chart="growth"></div>
     <div class="toggle" role="group" aria-label="Chart type">
       <button type="button" data-growth="bar" class="on">Bars</button>
       <button type="button" data-growth="line">Line</button>
     </div>
     <p class="src">Source: BPS.</p>`)}
  ${section('What the economy is made of', 'Services are the largest part of output; manufacturing alone is about 19% of GDP.',
    `<div class="duo"><div class="chartbox" data-chart="sectors"></div>
     <ul class="legend">${sectorList}</ul></div>
     <p class="src">Source: World Bank, value added by sector, 2024. The four shares add to 100%: the last slice is net taxes on products (taxes minus subsidies).</p>`)}
  ${section('What GDP is spent on', 'Household consumption is more than half of GDP; investment is close to a third.',
    `<div class="tablewrap"><table class="data"><thead><tr><th>Component</th><th>Share of GDP</th></tr></thead><tbody>${expRows}</tbody></table></div>
     <p class="src">Source: CIA World Factbook, 2024.</p>`)}
  ${section('Trade', 'Indonesia has run a goods trade surplus every month since May 2020 — 77 straight months to September 2026. The cumulative surplus for January–September 2026 was US$10.61 billion: a US$34.21 billion non-oil & gas surplus partly offset by a US$23.60 billion oil & gas deficit.',
    `<div class="grid">
      ${card({ label: 'Exports (goods)', value: TRADE.exportsGoods.value, detail: 'Merchandise exports, September', year: TRADE.exportsGoods.year, source: TRADE.exportsGoods.source })}
      ${card({ label: 'Imports (goods)', value: TRADE.importsGoods.value, detail: 'Merchandise imports, September', year: TRADE.importsGoods.year, source: TRADE.importsGoods.source })}
      ${card({ label: 'Goods trade surplus', value: TRADE.surplusGoods.value, detail: 'Exports minus imports, September', year: TRADE.surplusGoods.year, source: TRADE.surplusGoods.source })}
      ${card({ label: 'Foreign-exchange reserves', value: TRADE.reserves.value, detail: '5.3 months of imports (BI’s measure)', year: TRADE.reserves.year, source: TRADE.reserves.source })}
    </div>
    <h3>Main export partners</h3>
    <div class="chartbox" data-chart="partners"></div>
    <p class="src">Source: CIA World Factbook, 2023 shares; BPS and Bank Indonesia for trade and reserves.</p>`)}`;
}

export function populationView() {
  const provRows = PROVINCES.map((p) => `<tr>
    <td>${esc(p.name)}</td><td class="num">${p.pop.toFixed(2)}</td><td>${esc(p.capital)}</td></tr>`).join('');
  const islandRows = ISLANDS.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.value}%</td></tr>`).join('');
  const ageList = AGE.map((d) => `<li><span class="dot" style="background:${['#0e5a52', '#d98a1f', '#7ba7a0'][AGE.indexOf(d)]}"></span>${esc(d.group)} — <strong>${d.value}%</strong></li>`).join('');
  return `
  <header class="hero"><p class="kicker">Population</p>
    <h1>287.2 million people</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. The population grows about 1% a year, and the working-age share is near its peak — a demographic dividend that lasts into the 2030s.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Population', value: '287.2M', detail: 'BPS mid-year projection', year: '2026', source: 'BPS' })}
    ${card({ label: '2020 census', value: '270.2M', detail: 'Last full census count', year: '2020', source: 'BPS' })}
    ${card({ label: 'Fertility rate', value: '2.12', detail: 'Births per woman', year: '2024', source: 'World Bank' })}
    ${card({ label: 'Median province', value: '3.78M', detail: 'Middle province of 38', year: '2025', source: 'BPS' })}
  </div>
  ${section('Population, 2020–2026', 'Millions of people. The count rose by about 17 million in six years.',
    `<div class="chartbox" data-chart="population"></div>
     <p class="src">Source: BPS — 2020 census, then mid-year projections.</p>`)}
  ${section('Age structure', 'Two in three Indonesians are of working age (15–64). About one in thirteen is 65 or older.',
    `<div class="duo"><div class="chartbox" data-chart="age"></div>
     <ul class="legend">${ageList}</ul></div>
     <p class="src">Source: World Bank, 2025.</p>`)}
  ${section('Largest provinces', 'The three Javanese provinces hold 131 million people between them — more than Japan. Sort the table to explore.',
    `<div class="toggle" role="group" aria-label="Sort provinces">
       <button type="button" data-prov="pop-desc" class="on">Largest first</button>
       <button type="button" data-prov="pop-asc">Smallest first</button>
       <button type="button" data-prov="name">A–Z</button>
     </div>
    <div class="tablewrap"><table class="data" id="province-table">
      <thead><tr><th>Province</th><th>Population (millions)</th><th>Capital</th></tr></thead>
      <tbody>${provRows}</tbody>
    </table></div>
    <p class="src">Source: BPS, mid-2025. Smallest province: South Papua, 0.55 million.</p>`)}
  ${section('Where people live', 'Share of the national population by island group.',
    `<div class="tablewrap"><table class="data"><thead><tr><th>Island group</th><th>Share</th></tr></thead><tbody>${islandRows}</tbody></table></div>
     <p class="src">Source: Dukcapil (Directorate General of Population and Civil Registration), 2025.</p>`)}`;
}

export function labourView() {
  return `
  <header class="hero"><p class="kicker">Labour &amp; welfare</p>
    <h1>Work, wages and poverty</h1>
    <p class="lede">Unemployment fell to 4.75% in August 2026, and the poverty rate fell to 8.07% in March 2026 — the lowest in the series shown here.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Unemployment', value: '4.75%', detail: '7.38 million people unemployed', year: 'Aug 2026', source: 'BPS' })}
    ${card({ label: 'Average wage', value: 'Rp3.42M', detail: 'Average monthly wage of workers', year: 'Aug 2026', source: 'BPS' })}
    ${card({ label: 'Labour force', value: '155.37M', detail: 'People working or looking for work', year: 'Aug 2026', source: 'BPS' })}
    ${card({ label: 'Poverty rate', value: '8.07%', detail: '22.93 million people', year: 'Mar 2026', source: 'BPS' })}
  </div>
  ${section('Unemployment, 2021–2026', 'Open unemployment rate, August, percent of the labour force. It has fallen every year in this series.',
    `<div class="chartbox" data-chart="unemployment"></div>
     <p class="src">Source: BPS.</p>`)}
  ${section('Poverty, 2021–2026', 'Poverty rate, March, percent of the population. It has fallen every year in this series.',
    `<div class="chartbox" data-chart="poverty"></div>
     <p class="src">Source: BPS.</p>`)}
  ${section('Where people work', 'Half of all workers are in services; agriculture still employs more than a quarter.',
    `<div class="chartbox" data-chart="employment"></div>
     <p class="src">Source: World Bank / CIA World Factbook, 2024.</p>`)}`;
}

export function pricesView() {
  const umpRows = UMP.map((u) => `<tr>
    <td>${esc(u.province)}</td><td class="num">Rp${u.wage.toLocaleString('en-US')}</td></tr>`).join('');
  return `
  <header class="hero"><p class="kicker">Prices &amp; wages</p>
    <h1>What things cost</h1>
    <p class="lede">Inflation is inside Bank Indonesia's 2.5±1% target band, and provincial minimum wages rose 3.5%–7.3% in 2026.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Inflation', value: '3.23%', detail: 'October year on year', year: 'Oct 2026', source: 'BPS' })}
    ${card({ label: 'Policy rate (BI-Rate)', value: '6.00%', detail: 'Raised 25 bps from 5.75%, 17–18 Nov 2026', year: 'Nov 2026', source: 'Bank Indonesia' })}
    ${card({ label: 'Highest minimum wage', value: 'Rp5.73M', detail: 'DKI Jakarta, per month', year: '2026', source: 'Ministry of Manpower' })}
    ${card({ label: 'Lowest minimum wage', value: 'Rp2.32M', detail: 'West Java, per month', year: '2026', source: 'Ministry of Manpower' })}
  </div>
  ${section('Inflation, 2026 by month', 'Consumer-price inflation, year on year, by month. It peaked at 4.76% in February 2026, then eased to 3.23% in October.',
    `<div class="chartbox" data-chart="inflation"></div>
     <p class="src">Source: BPS.</p>`)}
  ${section('Minimum wages, 2026', 'Provincial minimum wage (UMP), rupiah per month, for all 38 provinces. Sort to see the highest and lowest.',
    `<div class="toggle" role="group" aria-label="Sort wages">
       <button type="button" data-ump="wage-desc" class="on">Highest first</button>
       <button type="button" data-ump="wage-asc">Lowest first</button>
       <button type="button" data-ump="name">A–Z</button>
     </div>
    <div class="tablewrap"><table class="data" id="ump-table">
      <thead><tr><th>Province</th><th>UMP 2026 (Rp/month)</th></tr></thead>
      <tbody>${umpRows}</tbody>
    </table></div>
    <p class="src">Source: Ministry of Manpower / governor decrees (PP 49/2025). All 38 provinces; Aceh held its 2025 level. Lowest: West Java Rp2,317,601; highest: DKI Jakarta Rp5,729,876.</p>`)}`;
}

export function sourcesView() {
  const rows = SOURCES.map((s) => `<tr>
    <td><strong>${esc(s.org)}</strong></td><td>${esc(s.what)}</td><td>${esc(s.site)}</td></tr>`).join('');
  return `
  <header class="hero"><p class="kicker">Sources &amp; method</p>
    <h1>Where every number comes from</h1>
    <p class="lede">No figure on this site is estimated by us. Each one was read from the source named beside it and checked 28–29 November 2026. Years differ because publishers release on different schedules; the year shown is the year the figure is for.</p>
  </header>
  <div class="tablewrap"><table class="data"><thead><tr><th>Source</th><th>What it supplied</th><th>Site</th></tr></thead><tbody>${rows}</tbody></table></div>
  <section class="block"><h2>Notes on the numbers</h2>
    <ul class="notes">
      <li><strong>Population.</strong> BPS mid-year projections; 2020 is the census count (270.2 million). The civil registry (Dukcapil) counts 290.1 million at 30 June 2026 — a different measure, from registrations rather than projections — so this site uses the BPS series throughout.</li>
      <li><strong>Unemployment.</strong> BPS open unemployment rate (TPT). The World Bank's modelled ILO estimate uses a different definition and is not mixed in.</li>
      <li><strong>Poverty.</strong> BPS March series, the national poverty line. The March 2026 count (22.93 million, 8.07%) rests on the March 2026 SUSENAS population of about 284 million — the population implied by BPS's own two figures — not on the 287.2 million mid-year projection shown as the headline population, so 8.07% × 287.2M (≈23.2M) is not the March count. Extreme poverty is the share below the extreme line.</li>
      <li><strong>Inflation.</strong> Year-on-year consumer-price inflation, as BPS publishes it each month; the chart shows January–October 2026.</li>
      <li><strong>GDP.</strong> Nominal GDP in rupiah is BPS; the US-dollar figure uses the IMF/BPS conversion. GDP (PPP) is the World Bank's 2024 estimate. Quarterly growth is year on year.</li>
      <li><strong>Trade.</strong> Merchandise (goods) exports, imports and surplus are the September 2026 monthly figures from BPS; the cumulative surplus covers January–September 2026. BPS's published cumulative surplus is US$10.61 billion; the rounded cumulative export (US$221.23B) minus import (US$210.63B) figures give US$10.60B — the US$0.01B gap is rounding in BPS's published totals.</li>
      <li><strong>Reserves.</strong> Bank Indonesia's own measure: US$146.8 billion at end-October 2026 equals 5.3 months of imports, or 5.2 months of imports and servicing government external debt (BI, 6 November 2026). BI divides reserves by average monthly imports, not by one month's goods imports — US$146.8B ÷ September 2026 goods imports (US$24.23B) ≈ 6.1 months is a different calculation.</li>
    </ul>
  </section>
  <p class="fine">NusaData is an independent site. It is not affiliated with BPS, the World Bank, the IMF, Bank Indonesia or any other source named here, and it copies none of their branding.</p>`;
}

// Render a chart into every .chartbox on the page.
export function paintCharts() {
  document.querySelectorAll('[data-chart]').forEach((box) => {
    const kind = box.dataset.chart;
    if (kind === 'growth') box.innerHTML = barChart(GROWTH);
    else if (kind === 'inflation') box.innerHTML = lineChart(INFLATION);
    else if (kind === 'provinces') box.innerHTML = hbarChart(PROVINCES.map((p) => ({ name: p.name, value: p.pop })), { unit: 'M' });
    else if (kind === 'population') box.innerHTML = barChart(POPULATION.map((d) => ({ year: d.year, value: d.value })));
    else if (kind === 'age') box.innerHTML = donutChart(AGE.map((d) => ({ name: d.group, value: d.value })), { colors: ['#0e5a52', '#d98a1f', '#7ba7a0'], centreLabel: 'of population' });
    else if (kind === 'sectors') box.innerHTML = donutChart(SECTORS, { centreLabel: 'of GDP' });
    else if (kind === 'partners') box.innerHTML = hbarChart(PARTNERS.map((d) => ({ name: d.name, value: d.value })), { unit: '%' });
    else if (kind === 'unemployment') box.innerHTML = lineChart(UNEMPLOYMENT, { color: '#0e5a52' });
    else if (kind === 'poverty') box.innerHTML = lineChart(POVERTY, { color: '#0e5a52' });
    else if (kind === 'employment') box.innerHTML = hbarChart([
      { name: 'Services', value: 50.2 }, { name: 'Agriculture', value: 27.3 }, { name: 'Industry', value: 22.5 },
    ], { unit: '%' });
  });
}
