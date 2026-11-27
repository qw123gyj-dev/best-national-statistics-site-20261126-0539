// main.js — the site's router and control wiring. Hash routes pick a page
// from views.js; the controls on each page update a small state object and
// re-render, so every control does what it says without a page reload.
//
//   #/                home
//   #/population      population page (year + region selectors)
//   #/economy         economy page (GDP measure + chart type toggles)
//   #/labour          work page (sortable jobs table)
//   #/health, #/education, #/environment
//   #/data            datasets (search) and methods
//   #/release/<slug>  one release in full
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  dataPage,
  economyPage,
  educationPage,
  environmentPage,
  healthPage,
  homePage,
  labourPage,
  notFound,
  populationPage,
  releasePage,
} from './views.js';

const app = document.getElementById('app');

// Page state, kept across navigations within the session.
const state = {
  year: 2025,
  region: 'all',
  econMode: 'total',
  chartKind: 'line',
  sortKey: 'jobs',
  sortDir: 'desc',
  homeQuery: '',
  dataQuery: '',
};

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/labour', 'Work'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/environment', 'Environment'],
  ['#/data', 'Data & methods'],
];

function navHtml(active) {
  return NAV.map(([href, label]) => `<a href="${href}"${href === active ? ' class="active"' : ''}>${label}</a>`).join('');
}

function route() {
  const hash = location.hash || '#/';
  const release = hash.match(/^#\/release\/([^/?]+)/);
  if (release) return { page: 'release', slug: decodeURIComponent(release[1]), nav: '#/' };
  const match = NAV.find(([href]) => href === hash);
  if (match) return { page: hash.slice(2) || 'home', nav: hash };
  return { page: 'missing', nav: '' };
}

function render() {
  window.__shotReady = false;
  const r = route();
  let html = '';
  let title = 'Aldermere in Numbers';
  if (r.page === 'home') { html = homePage(state); }
  else if (r.page === 'population') { html = populationPage(state); title = 'Population | Aldermere in Numbers'; }
  else if (r.page === 'economy') { html = economyPage(state); title = 'Economy | Aldermere in Numbers'; }
  else if (r.page === 'labour') { html = labourPage(state); title = 'Work | Aldermere in Numbers'; }
  else if (r.page === 'health') { html = healthPage(); title = 'Health | Aldermere in Numbers'; }
  else if (r.page === 'education') { html = educationPage(); title = 'Education | Aldermere in Numbers'; }
  else if (r.page === 'environment') { html = environmentPage(); title = 'Environment | Aldermere in Numbers'; }
  else if (r.page === 'data') { html = dataPage(state); title = 'Data & methods | Aldermere in Numbers'; }
  else if (r.page === 'release') {
    html = releasePage(r.slug);
    const found = html.includes('Statistical release');
    title = found ? 'Release | Aldermere in Numbers' : title;
  } else { html = notFound(); title = 'Page not found | Aldermere in Numbers'; }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('nav.main a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === r.nav);
  });
  wire(r.page);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire(page) {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  const regionSelect = document.getElementById('region-select');
  if (regionSelect) {
    regionSelect.addEventListener('change', () => {
      state.region = regionSelect.value;
      render();
    });
  }
  document.querySelectorAll('[data-econ]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.econMode = btn.getAttribute('data-econ');
      render();
    });
  });
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chartKind = btn.getAttribute('data-chart');
      render();
    });
  });
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortKey = key;
        state.sortDir = key === 'sector' ? 'asc' : 'desc';
      }
      render();
    });
  });
  const homeSearch = document.getElementById('home-search');
  if (homeSearch) {
    homeSearch.addEventListener('input', () => {
      state.homeQuery = homeSearch.value;
      const keepFocus = document.activeElement === homeSearch;
      const pos = homeSearch.selectionStart;
      render();
      if (keepFocus) {
        const again = document.getElementById('home-search');
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  const dataSearch = document.getElementById('data-search');
  if (dataSearch) {
    dataSearch.addEventListener('input', () => {
      state.dataQuery = dataSearch.value;
      const keepFocus = document.activeElement === dataSearch;
      const pos = dataSearch.selectionStart;
      render();
      if (keepFocus) {
        const again = document.getElementById('data-search');
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();
