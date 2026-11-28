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
  ${section('Growth, year by year', 'Real GDP growth stayed around 5% after the 2020 pandemic contraction — the economy grew 5.11% in 2025.',
    `<div class="chartbox" data-chart="growth"></div>
     <div class="toggle" role="group" aria-label="Chart type">
       <button type="button" data-growth="bar" class="on">Bars</button>
       <button type="button" data-growth="line">Line</button>
     </div>
     <p class="src">Source: BPS (Statistics Indonesia), 2019–2025.</p>`)}
  ${section('Prices: inflation', 'Consumer-price inflation, December year on year. The 2022 spike followed the fuel-price adjustment; by December 2024 it was 1.57%, and 2.92% in December 2025.',
    `<div class="chartbox" data-chart="inflation"></div>
     <p class="src">Source: BPS, 2021–2025.</p>`)}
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
  const sectorList = SECTORS.map((d) => `<li><span class="dot" style="background:${['#0e5a52', '#d98a1f', '#7ba7a0'][SECTORS.indexOf(d)]}"></span>${esc(d.name)} — <strong>${d.value}%</strong></li>`).join('');
  const expRows = EXPENDITURE.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.value > 0 ? '' : '−'}${Math.abs(d.value)}%</td></tr>`).join('');
  return `
  <header class="hero"><p class="kicker">Economy</p>
    <h1>A US$1.45 trillion economy</h1>
    <p class="lede">Indonesia is the 16th largest economy in the world by nominal GDP and the 7th by purchasing power parity (about US$4.10 trillion in 2024). Growth has held near 5% a year since the pandemic.</p>
  </header>
  <div class="grid">
    ${card({ label: 'GDP (nominal)', value: 'US$1.45T', detail: 'Rp23,821 trillion', year: '2025', source: 'BPS / IMF' })}
    ${card({ label: 'GDP per capita', value: 'US$5,083', detail: 'Rp83.7 million', year: '2025', source: 'BPS' })}
    ${card({ label: 'GDP (PPP)', value: 'US$4.10T', detail: '7th largest in the world', year: '2024', source: 'World Bank' })}
    ${card({ label: 'GDP growth', value: '5.11%', detail: 'Up from 5.03% in 2024', year: '2025', source: 'BPS' })}
  </div>
  ${section('Growth 2019–2025', 'Real GDP growth, percent per year. The only contraction in the series is 2020, the pandemic year.',
    `<div class="chartbox" data-chart="growth"></div>
     <div class="toggle" role="group" aria-label="Chart type">
       <button type="button" data-growth="bar" class="on">Bars</button>
       <button type="button" data-growth="line">Line</button>
     </div>
     <p class="src">Source: BPS.</p>`)}
  ${section('What the economy is made of', 'Services are the largest part of output; manufacturing alone is about 19% of GDP.',
    `<div class="duo"><div class="chartbox" data-chart="sectors"></div>
     <ul class="legend">${sectorList}</ul></div>
     <p class="src">Source: World Bank, value added by sector, 2024. Shares do not add to 100% because GDP also includes taxes on products minus subsidies.</p>`)}
  ${section('What GDP is spent on', 'Household consumption is more than half of GDP; investment is close to a third.',
    `<div class="tablewrap"><table class="data"><thead><tr><th>Component</th><th>Share of GDP</th></tr></thead><tbody>${expRows}</tbody></table></div>
     <p class="src">Source: CIA World Factbook, 2024.</p>`)}
  ${section('Trade', 'Indonesia has run a goods trade surplus every month since May 2020 — 67 straight months to November 2025.',
    `<div class="grid">
      ${card({ label: 'Exports (goods)', value: TRADE.exportsGoods.value, detail: 'Merchandise exports', year: TRADE.exportsGoods.year, source: TRADE.exportsGoods.source })}
      ${card({ label: 'Imports (goods)', value: TRADE.importsGoods.value, detail: 'Merchandise imports', year: TRADE.importsGoods.year, source: TRADE.importsGoods.source })}
      ${card({ label: 'Goods trade surplus', value: TRADE.surplusGoods.value, detail: 'Exports minus imports', year: TRADE.surplusGoods.year, source: TRADE.surplusGoods.source })}
      ${card({ label: 'Foreign-exchange reserves', value: TRADE.reserves.value, detail: 'US$150.1B at end-Nov 2025', year: TRADE.reserves.year, source: TRADE.reserves.source })}
    </div>
    <h3>Main export partners</h3>
    <div class="chartbox" data-chart="partners"></div>
    <p class="src">Source: CIA World Factbook, 2023 shares; BPS and Bank Indonesia for trade and reserves.</p>`)}`;
}

export function populationView() {
  const provRows = PROVINCES.map((p) => `<tr>
    <td>${esc(p.name)}</td><td class="num">${p.pop.toFixed(2)}</td><td>${esc(p.capital)}</td></tr>`).join('');
  const islandRows = ISLANDS.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.value}%</td></tr>`).join('');
  return `
  <header class="hero"><p class="kicker">Population</p>
    <h1>284.4 million people</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. The population grows about 0.8% a year, and the working-age share is near its peak — a demographic dividend that lasts into the 2030s.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Population', value: '284.4M', detail: 'BPS mid-year projection', year: '2025', source: 'BPS' })}
    ${card({ label: '2020 census', value: '270.2M', detail: 'Last full census count', year: '2020', source: 'BPS' })}
    ${card({ label: 'Fertility rate', value: '2.12', detail: 'Births per woman', year: '2024', source: 'World Bank' })}
    ${card({ label: 'Median province', value: '3.78M', detail: 'Middle province of 38', year: '2025', source: 'BPS' })}
  </div>
  ${section('Population, 2020–2025', 'Millions of people. The count rose by about 14 million in five years.',
    `<div class="chartbox" data-chart="population"></div>
     <p class="src">Source: BPS — 2020 census, then mid-year projections.</p>`)}
  ${section('Age structure', 'Two in three Indonesians are of working age (15–64). About one in thirteen is 65 or older.',
    `<div class="chartbox" data-chart="age"></div>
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
    <p class="lede">Unemployment has stayed below 5% since February 2024, and the poverty rate fell to 8.47% in March 2025 — the lowest in the series shown here.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Unemployment', value: '4.85%', detail: 'Lowest since 1997 was 4.76% (Feb 2025)', year: 'Aug 2025', source: 'BPS' })}
    ${card({ label: 'Labour-force participation', value: '70.59%', detail: 'Share of working-age population', year: 'Aug 2025', source: 'BPS' })}
    ${card({ label: 'Labour force', value: '147.1M', detail: 'People working or looking for work', year: '2024', source: 'CIA World Factbook' })}
    ${card({ label: 'Poverty rate', value: '8.47%', detail: 'About 24.1 million people', year: 'Mar 2025', source: 'BPS' })}
  </div>
  ${section('Unemployment, 2021–2025', 'Open unemployment rate, August, percent of the labour force. It has fallen every year in this series.',
    `<div class="chartbox" data-chart="unemployment"></div>
     <p class="src">Source: BPS.</p>`)}
  ${section('Poverty, 2021–2025', 'Poverty rate, March, percent of the population. Extreme poverty fell to 0.85% in March 2025.',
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
    <p class="lede">Inflation is inside Bank Indonesia's 1.5–3.5% target band, and provincial minimum wages rose 6.5% on average in 2025.</p>
  </header>
  <div class="grid">
    ${card({ label: 'Inflation', value: '2.92%', detail: 'December year on year', year: '2025', source: 'BPS' })}
    ${card({ label: 'Policy rate (BI-Rate)', value: '4.75%', detail: 'Set 16–17 December 2025', year: 'Dec 2025', source: 'Bank Indonesia' })}
    ${card({ label: 'Highest minimum wage', value: 'Rp5.40M', detail: 'DKI Jakarta, per month', year: '2025', source: 'Ministry of Manpower' })}
    ${card({ label: 'Lowest minimum wage', value: 'Rp2.17M', detail: 'Central Java, per month', year: '2025', source: 'Ministry of Manpower' })}
  </div>
  ${section('Inflation, 2021–2025', 'Consumer-price inflation, December year on year. The 2022 peak of 5.51% followed the subsidised-fuel price rise.',
    `<div class="chartbox" data-chart="inflation"></div>
     <p class="src">Source: BPS.</p>`)}
  ${section('Minimum wages, 2025', 'Provincial minimum wage (UMP), rupiah per month. Sort to see the highest and lowest.',
    `<div class="toggle" role="group" aria-label="Sort wages">
       <button type="button" data-ump="wage-desc" class="on">Highest first</button>
       <button type="button" data-ump="wage-asc">Lowest first</button>
       <button type="button" data-ump="name">A–Z</button>
     </div>
    <div class="tablewrap"><table class="data" id="ump-table">
      <thead><tr><th>Province</th><th>UMP 2025 (Rp/month)</th></tr></thead>
      <tbody>${umpRows}</tbody>
    </table></div>
    <p class="src">Source: Ministry of Manpower (Permenaker No. 16/2024). Average rise across provinces: 6.5%.</p>`)}`;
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
      <li><strong>Population.</strong> BPS mid-year projections; 2020 is the census count (270.2 million). The civil registry (Dukcapil) counts 288.3 million at end-2025 — a different measure, from registrations rather than projections — so this site uses the BPS series throughout.</li>
      <li><strong>Unemployment.</strong> BPS open unemployment rate (TPT). The World Bank's modelled ILO estimate (3.2% for 2025) uses a different definition and is not mixed in.</li>
      <li><strong>Poverty.</strong> BPS March series, the national poverty line. Extreme poverty is the share below the extreme line (0.85% in March 2025).</li>
      <li><strong>Inflation.</strong> December year-on-year consumer-price inflation, as BPS publishes it each December.</li>
      <li><strong>GDP.</strong> Nominal GDP in rupiah is BPS; the US-dollar figure uses the IMF/BPS conversion. GDP (PPP) is the World Bank's 2024 estimate.</li>
      <li><strong>Trade.</strong> Merchandise (goods) exports and imports are BPS; goods-and-services exports are the CIA World Factbook's balance-of-payments figure.</li>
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
    else if (kind === 'age') box.innerHTML = donutChart(AGE.map((d) => ({ name: d.group, value: d.value })), { colors: ['#0e5a52', '#d98a1f', '#7ba7a0'] });
    else if (kind === 'sectors') box.innerHTML = donutChart(SECTORS);
    else if (kind === 'partners') box.innerHTML = hbarChart(PARTNERS.map((d) => ({ name: d.name, value: d.value })), { unit: '%' });
    else if (kind === 'unemployment') box.innerHTML = lineChart(UNEMPLOYMENT, { color: '#0e5a52' });
    else if (kind === 'poverty') box.innerHTML = lineChart(POVERTY, { color: '#0e5a52' });
    else if (kind === 'employment') box.innerHTML = hbarChart([
      { name: 'Services', value: 50.2 }, { name: 'Agriculture', value: 27.3 }, { name: 'Industry', value: 22.5 },
    ], { unit: '%' });
  });
}
