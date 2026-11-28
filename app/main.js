// NusaData — router and controls. Hash routes: #/ (overview), #/economy,
// #/population, #/labour, #/prices, #/sources. Every control on the site
// is wired here: chart-type toggles, table sorts and the indicator search.

import { GROWTH, PROVINCES, UMP } from './data.js';
import { barChart, lineChart } from './charts.js';
import {
  overviewView, economyView, populationView, labourView, pricesView,
  sourcesView, paintCharts,
} from './views.js';

const ROUTES = {
  '': overviewView,
  'economy': economyView,
  'population': populationView,
  'labour': labourView,
  'prices': pricesView,
  'sources': sourcesView,
};

const TITLES = {
  '': 'Indonesia in numbers',
  'economy': 'Economy',
  'population': 'Population',
  'labour': 'Labour & welfare',
  'prices': 'Prices & wages',
  'sources': 'Sources & method',
};

const app = document.getElementById('app');

function setActiveNav(route) {
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function sortRows(tbody, key, dir) {
  const rows = [...tbody.querySelectorAll('tr')];
  rows.sort((a, b) => {
    const av = a.dataset[key], bv = b.dataset[key];
    const an = parseFloat(av), bn = parseFloat(bv);
    if (!Number.isNaN(an) && !Number.isNaN(bn)) return dir * (an - bn);
    return dir * String(av).localeCompare(String(bv));
  });
  rows.forEach((r) => tbody.appendChild(r));
}

function wireControls(route) {
  // Growth chart Bars / Line toggle (overview + economy).
  document.querySelectorAll('[data-growth]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-growth]').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      document.querySelectorAll('[data-chart="growth"]').forEach((box) => {
        box.innerHTML = btn.dataset.growth === 'line' ? lineChart(GROWTH, { color: '#0e5a52' }) : barChart(GROWTH);
      });
    });
  });

  // Province table sort.
  const provTable = document.getElementById('province-table');
  if (provTable) {
    const tbody = provTable.querySelector('tbody');
    tbody.querySelectorAll('tr').forEach((tr) => {
      const cells = tr.querySelectorAll('td');
      tr.dataset.pop = parseFloat(cells[1].textContent);
      tr.dataset.name = cells[0].textContent;
    });
    document.querySelectorAll('[data-prov]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-prov]').forEach((b) => b.classList.remove('on'));
        btn.classList.add('on');
        const mode = btn.dataset.prov;
        if (mode === 'pop-desc') sortRows(tbody, 'pop', -1);
        else if (mode === 'pop-asc') sortRows(tbody, 'pop', 1);
        else sortRows(tbody, 'name', 1);
      });
    });
  }

  // Minimum-wage table sort.
  const umpTable = document.getElementById('ump-table');
  if (umpTable) {
    const tbody = umpTable.querySelector('tbody');
    tbody.querySelectorAll('tr').forEach((tr) => {
      const cells = tr.querySelectorAll('td');
      tr.dataset.wage = parseFloat(cells[1].textContent.replace(/[^0-9]/g, ''));
      tr.dataset.name = cells[0].textContent;
    });
    document.querySelectorAll('[data-ump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-ump]').forEach((b) => b.classList.remove('on'));
        btn.classList.add('on');
        const mode = btn.dataset.ump;
        if (mode === 'wage-desc') sortRows(tbody, 'wage', -1);
        else if (mode === 'wage-asc') sortRows(tbody, 'wage', 1);
        else sortRows(tbody, 'name', 1);
      });
    });
  }

  // Indicator search (overview).
  const search = document.getElementById('indicator-search');
  const table = document.getElementById('indicator-table');
  if (search && table) {
    const empty = document.getElementById('indicator-empty');
    const count = document.getElementById('indicator-count');
    const total = table.querySelectorAll('tbody tr').length;
    const update = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      table.querySelectorAll('tbody tr').forEach((tr) => {
        const hit = q === '' || tr.textContent.toLowerCase().includes(q);
        tr.hidden = !hit;
        if (hit) shown++;
      });
      empty.hidden = shown > 0;
      if (count) count.textContent = q === '' ? `${total} headline indicators.` : `${shown} of ${total} indicators match “${search.value.trim()}”.`;
    };
    search.addEventListener('input', update);
    update();
  }
}

function render() {
  const route = location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const view = ROUTES[route] ?? overviewView;
  const key = ROUTES[route] ? route : '';
  app.innerHTML = view();
  document.title = `NusaData — ${TITLES[key]}`;
  setActiveNav(key);
  paintCharts();
  wireControls(key);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
