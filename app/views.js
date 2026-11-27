// views.js — every page of the site as a function returning HTML, plus the
// wiring that makes the page controls work. Routes are hash routes:
//
//   #/                 home: headline figures, population chart, releases
//   #/population       population by year and by region, age structure
//   #/economy          GDP, inflation, sectors, trade
//   #/labour           unemployment, jobs by sector
//   #/health           life expectancy and health indicators
//   #/education        attainment and schooling indicators
//   #/environment      emissions, renewables, land and waste
//   #/data             downloadable datasets, methods and sources
//   #/release/<slug>   one statistical release in full
//
// All figures come from data.js. Nothing here fetches anything.

import {
  AGE_GROUPS,
  COUNTRY,
  DATASETS,
  EDUCATION,
  ENVIRONMENT,
  HEADLINES,
  HEALTH,
  JOBS_BY_SECTOR,
  POPULATION_EXACT,
  REGIONS,
  RELEASES,
  SECTORS,
  SERIES,
  TRADE,
  YEARS,
  fmt,
} from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

function sourceLine(source, year) {
  return `<p class="source-note">Source: <b>${source}</b> · ${year} · ${COUNTRY.office}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function seriesPoints(series) {
  return YEARS.map((y, i) => ({ x: String(y), y: series.values[i] }));
}

// ---------------------------------------------------------------- home

export function homePage(state) {
  const query = (state.homeQuery ?? '').trim().toLowerCase();
  const cards = HEADLINES.filter((h) => {
    if (!query) return true;
    return `${h.label} ${h.value} ${h.blurb}`.toLowerCase().includes(query);
  });
  const cardHtml = cards.length
    ? cards.map((h) => `
      <a class="card" href="${h.route}">
        <div class="label">${h.label}</div>
        <div class="value">${h.value}</div>
        <div class="unit">${h.unit}</div>
        <div class="change ${h.change.startsWith('+') ? 'up' : h.change.startsWith('−') ? 'down' : 'flat'}">${h.change} ${h.changeNote}</div>
        <div class="blurb">${h.blurb}</div>
        <div class="go">See ${h.label.toLowerCase()} →</div>
        <div class="small">Source: ${h.source}</div>
      </a>`).join('')
    : '<p>No figure matches that search. Try “population”, “GDP” or “life expectancy”.</p>';
  const releases = RELEASES.map((r) => `
    <div class="release">
      <div class="date">${r.date}</div>
      <h3><a href="#/release/${r.slug}">${r.title}</a></h3>
      <p>${r.summary}</p>
    </div>`).join('');
  return `
    <h1>${COUNTRY.name} in numbers</h1>
    <p class="lede">The official statistics of ${COUNTRY.name} — population, economy,
    work, health, education and the environment — published by the
    ${COUNTRY.office}. Every figure on this site names its source and year.</p>
    <div class="controls">
      <label for="home-search">Find a figure</label>
      <input type="search" id="home-search" placeholder="Try “unemployment” or “GDP”…" value="${state.homeQuery ?? ''}">
    </div>
    <div class="grid-cards">${cardHtml}</div>
    <h2>Population, 2015–2025</h2>
    <div class="chart-box">
      <p class="chart-title">People living in ${COUNTRY.name} (thousands)</p>
      ${lineChart(seriesPoints(SERIES.population), {
        label: 'Population of Aldermere 2015 to 2025',
        formatY: (v) => fmt(v),
        formatValue: (v) => `${fmt(v)} thousand`,
      })}
      ${sourceLine(SERIES.population.source, 2025)}
    </div>
    <h2>Latest releases</h2>
    ${releases}
    <p><a class="btn" href="#/data">Browse all datasets →</a></p>`;
}

// ---------------------------------------------------------------- population

export function populationPage(state) {
  const year = state.year;
  const idx = YEARS.indexOf(year);
  const pop = SERIES.population.values[idx];
  const prev = idx > 0 ? SERIES.population.values[idx - 1] : null;
  const change = prev === null ? null : (((pop - prev) / prev) * 100).toFixed(1);
  const region = REGIONS.find((r) => r.name === state.region) ?? null;
  const shownRegions = region ? [region] : REGIONS;
  const rows = [...REGIONS].sort((a, b) => b.pop - a.pop).map((r) => `
    <tr>
      <td>${r.name}</td>
      <td>${r.capital}</td>
      <td class="num">${fmt(r.pop)}</td>
      <td class="num">${fmt(r.area)}</td>
      <td class="num">${r.density}</td>
      <td class="num">${r.medianAge.toFixed(1)}</td>
    </tr>`).join('');
  return `
    <h1>Population</h1>
    <p class="lede">How many people live in ${COUNTRY.name}, where they live, and how
    old they are. The register counts everyone usually resident on 1 January.</p>
    <div class="controls">
      <label for="year-select">Year</label>
      <select id="year-select">${yearOptions(year)}</select>
      <label for="region-select">Region</label>
      <select id="region-select">
        <option value="all"${!region ? ' selected' : ''}>All regions</option>
        ${REGIONS.map((r) => `<option value="${r.name}"${region === r ? ' selected' : ''}>${r.name}</option>`).join('')}
      </select>
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>Population in ${year}</h3>
        <dl class="kv">
          <dt>People</dt><dd>${fmt(POPULATION_EXACT[idx])}</dd>
          <dt>Change on previous year</dt><dd>${change === null ? '—' : `+${change}%`}</dd>
          <dt>Density</dt><dd>${Math.round(POPULATION_EXACT[idx] / COUNTRY.areaKm2)} per km²</dd>
          <dt>Median age</dt><dd>41.2 years</dd>
        </dl>
        ${sourceLine('Population Register', year)}
      </div>
      <div class="panel">
        <h3>Age structure, 2025</h3>
        <p class="small">Share of the population in each age band.</p>
        ${hbarChart(AGE_GROUPS.map((a) => ({ x: a.group, y: a.share })), {
          label: 'Age structure of Aldermere 2025',
          formatValue: (v) => `${v.toFixed(1)}%`,
        })}
        ${sourceLine('Population Register', 2025)}
      </div>
    </div>
    <h2>Population by region, 2025</h2>
    <div class="chart-box">
      <p class="chart-title">${region ? `${region.name} — ${fmt(region.pop)} people` : 'People in each region (thousands)'}</p>
      ${barChart(shownRegions.map((r) => ({ x: r.name.replace(' ', '\n'), y: Math.round(r.pop / 1000) })), {
        label: 'Population by region 2025',
        formatY: (v) => fmt(v),
        formatValue: (v) => `${fmt(v)}k`,
      })}
      ${sourceLine('Population Register', 2025)}
    </div>
    <h2>Regions in detail</h2>
    <table class="data">
      <thead><tr>
        <th>Region</th><th>Main town</th>
        <th class="num">Population</th><th class="num">Area km²</th>
        <th class="num">Density</th><th class="num">Median age</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="source-note">Source: <b>Population Register, 1 January 2025</b> · ${COUNTRY.office}. Region populations sum to ${fmt(REGIONS.reduce((s, r) => s + r.pop, 0))}.</p>`;
}

// ---------------------------------------------------------------- economy

export function economyPage(state) {
  const perCapita = state.econMode === 'percapita';
  const gdpSeries = perCapita ? SERIES.gdpPerCapita : SERIES.gdp;
  const chart = state.chartKind === 'bar'
    ? barChart(seriesPoints(gdpSeries), {
      label: perCapita ? 'GDP per capita 2015 to 2025' : 'Real GDP 2015 to 2025',
      formatY: (v) => perCapita ? `$${fmt(v)}` : fmt(v),
      formatValue: (v) => perCapita ? `$${fmt(v)}` : `AKr ${v.toFixed(1)} bn`,
    })
    : lineChart(seriesPoints(gdpSeries), {
      label: perCapita ? 'GDP per capita 2015 to 2025' : 'Real GDP 2015 to 2025',
      formatY: (v) => perCapita ? `$${fmt(v)}` : fmt(v),
      formatValue: (v) => perCapita ? `$${fmt(v)}` : `AKr ${v.toFixed(1)} bn`,
    });
  const sectorRows = SECTORS.map((s) => `
    <tr><td>${s.sector}</td><td class="num">${s.share.toFixed(1)}%</td><td>${s.note}</td></tr>`).join('');
  const tradeRows = TRADE.map((t) => `
    <tr><td>${t.item}</td><td class="num">$${t.value.toFixed(1)} bn</td></tr>`).join('');
  return `
    <h1>Economy</h1>
    <p class="lede">Output, prices and trade. GDP is measured in constant 2020 prices;
    dollar figures use the Office's annual average rate of AKr 1 = $0.94.</p>
    <div class="controls">
      <span class="toggle" role="group" aria-label="GDP measure">
        <button type="button" data-econ="total" aria-pressed="${!perCapita}">GDP total</button>
        <button type="button" data-econ="percapita" aria-pressed="${perCapita}">Per person</button>
      </span>
      <span class="toggle" role="group" aria-label="Chart type">
        <button type="button" data-chart="line" aria-pressed="${state.chartKind === 'line'}">Line</button>
        <button type="button" data-chart="bar" aria-pressed="${state.chartKind === 'bar'}">Bars</button>
      </span>
    </div>
    <div class="chart-box">
      <p class="chart-title">${perCapita ? 'GDP per person, 2015–2025 (US$)' : 'Real GDP, 2015–2025 (AKr bn, 2020 prices)'}</p>
      ${chart}
      ${sourceLine(gdpSeries.source, 2025)}
    </div>
    <div class="two-col">
      <div>
        <h2>What the economy makes</h2>
        <table class="data">
          <thead><tr><th>Sector</th><th class="num">Share of output</th><th>What it covers</th></tr></thead>
          <tbody>${sectorRows}</tbody>
        </table>
        ${sourceLine('National Accounts', 2025)}
      </div>
      <div>
        <h2>Trade, 2025</h2>
        <table class="data">
          <thead><tr><th>Flow</th><th class="num">US$ bn</th></tr></thead>
          <tbody>${tradeRows}
            <tr><td><b>Goods &amp; services balance</b></td><td class="num"><b>+$15.2 bn</b></td></tr>
          </tbody>
        </table>
        ${sourceLine('Balance of Payments', 2025)}
        <h2>Inflation</h2>
        <div class="chart-box">
          <p class="chart-title">Consumer prices, % change on a year earlier</p>
          ${lineChart(seriesPoints(SERIES.inflation), {
    label: 'Consumer price inflation 2015 to 2025',
    formatY: (v) => `${v}%`,
    formatValue: (v) => `${v.toFixed(1)}%`,
  })}
          ${sourceLine(SERIES.inflation.source, 2025)}
        </div>
      </div>
    </div>`;
}

// ---------------------------------------------------------------- labour

function sortJobs(jobs, key, dir) {
  const sorted = [...jobs];
  sorted.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return dir === 'asc' ? cmp : -cmp;
  });
  return sorted;
}

export function labourPage(state) {
  const jobs = sortJobs(JOBS_BY_SECTOR, state.sortKey ?? 'jobs', state.sortDir ?? 'desc');
  const arrow = (key) => (state.sortKey ?? 'jobs') === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '';
  const rows = jobs.map((j) => `
    <tr><td>${j.sector}</td><td class="num">${j.jobs}</td><td class="num">${j.share.toFixed(1)}%</td></tr>`).join('');
  return `
    <h1>Work</h1>
    <p class="lede">Who works, where they work and what they earn. The Labour Force
    Survey interviews 12,000 households every quarter.</p>
    <div class="two-col">
      <div class="panel">
        <h3>Headline, October 2025</h3>
        <dl class="kv">
          <dt>Unemployment rate</dt><dd>3.8%</dd>
          <dt>Employment rate (16–64)</dt><dd>77.4%</dd>
          <dt>People in work</dt><dd>2,449,000</dd>
          <dt>Median monthly pay</dt><dd>AKr 4,180</dd>
          <dt>Vacancies</dt><dd>58,000</dd>
          <dt>Youth unemployment (16–24)</dt><dd>8.9%</dd>
        </dl>
        ${sourceLine('Labour Force Survey', 2025)}
      </div>
      <div class="chart-box">
        <p class="chart-title">Unemployment rate, 2015–2025 (%)</p>
        ${lineChart(seriesPoints(SERIES.unemployment), {
    label: 'Unemployment rate 2015 to 2025',
    formatY: (v) => `${v}%`,
    formatValue: (v) => `${v.toFixed(1)}%`,
  })}
        ${sourceLine(SERIES.unemployment.source, 2025)}
      </div>
    </div>
    <h2>Jobs by sector, 2025</h2>
    <p class="small">Click a column heading to sort the table.</p>
    <table class="data">
      <thead><tr>
        <th><button type="button" class="sort" data-sort="sector">Sector${arrow('sector')}</button></th>
        <th class="num"><button type="button" class="sort" data-sort="jobs">Jobs (thousands)${arrow('jobs')}</button></th>
        <th class="num"><button type="button" class="sort" data-sort="share">Share${arrow('share')}</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${sourceLine('Labour Force Survey', 2025)}`;
}

// ---------------------------------------------------------------- health

function indicatorTable(items) {
  const rows = items.map((it) => `
    <tr><td>${it.label}</td><td class="num">${it.value}</td><td class="num">${it.year}</td><td>${it.source}</td></tr>`).join('');
  return `<table class="data">
    <thead><tr><th>Indicator</th><th class="num">Figure</th><th class="num">Year</th><th>Source</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

export function healthPage() {
  return `
    <h1>Health</h1>
    <p class="lede">How long people live, how healthy they are and what care costs.
    Figures come from the life tables, the health survey and the health accounts.</p>
    <div class="chart-box">
      <p class="chart-title">Life expectancy at birth, 2015–2025 (years)</p>
      ${lineChart(seriesPoints(SERIES.lifeExpectancy), {
    label: 'Life expectancy 2015 to 2025',
    formatY: (v) => `${v}`,
    formatValue: (v) => `${v.toFixed(1)} years`,
  })}
      ${sourceLine(SERIES.lifeExpectancy.source, 2025)}
    </div>
    <h2>Health in 2025</h2>
    ${indicatorTable(HEALTH)}
    <p class="lede" style="margin-top:1.4rem">The gap between the longest- and
    shortest-lived regions is 2.3 years — Halden Coast at 83.1 years, the West
    Isles at 80.8. Smoking has fallen from 19.8% of adults in 2015 to 11.6% in
    2025, while adult obesity has risen from 18.9% to 21.4% over the same period.</p>`;
}

// ---------------------------------------------------------------- education

export function educationPage() {
  return `
    <h1>Education</h1>
    <p class="lede">Schooling, attainment and spending. The education register covers
    every pupil and student in state and independent education.</p>
    <h2>Education in 2025</h2>
    ${indicatorTable(EDUCATION)}
    <div class="two-col" style="margin-top:18px">
      <div class="panel">
        <h3>Who goes where</h3>
        <dl class="kv">
          <dt>Pupils in primary school</dt><dd>312,500</dd>
          <dt>Pupils in secondary school</dt><dd>298,100</dd>
          <dt>Students in tertiary education</dt><dd>198,400</dd>
          <dt>Apprentices</dt><dd>41,200</dd>
        </dl>
        ${sourceLine('Education Register', 2025)}
      </div>
      <div class="panel">
        <h3>Attainment is still rising</h3>
        <p>Tertiary attainment among 25–34 year olds rose from 41% in 2015 to
        54% in 2025. Women lead men by 9 points (58% against 49%). Upper
        secondary completion has held above 90% since 2021.</p>
        <p class="small">Source: Education Register 2025, ${COUNTRY.office}.</p>
      </div>
    </div>`;
}

// ---------------------------------------------------------------- environment

export function environmentPage() {
  return `
    <h1>Environment</h1>
    <p class="lede">Emissions, energy, land and waste — the numbers behind
    ${COUNTRY.name}'s path to net zero by 2045.</p>
    <div class="two-col">
      <div class="chart-box">
        <p class="chart-title">CO₂ per person, 2015–2025 (tonnes)</p>
        ${lineChart(seriesPoints(SERIES.emissions), {
    label: 'CO2 per capita 2015 to 2025',
    formatY: (v) => `${v}`,
    formatValue: (v) => `${v.toFixed(1)} tonnes`,
  })}
        ${sourceLine(SERIES.emissions.source, 2025)}
      </div>
      <div class="chart-box">
        <p class="chart-title">Renewables share of electricity, 2015–2025 (%)</p>
        ${lineChart(seriesPoints(SERIES.renewables), {
    label: 'Renewables share of electricity 2015 to 2025',
    formatY: (v) => `${v}%`,
    formatValue: (v) => `${v}%`,
  })}
        ${sourceLine(SERIES.renewables.source, 2025)}
      </div>
    </div>
    <h2>Environment in 2025</h2>
    ${indicatorTable(ENVIRONMENT)}
    <p class="lede" style="margin-top:1.4rem">Wind supplied 44% of electricity in
    2025 and hydro 19%. Emissions have fallen by a quarter since 2015 while the
    economy grew by more than a quarter — the first decade in the series where
    growth and emissions moved in opposite directions throughout.</p>`;
}

// ---------------------------------------------------------------- data

export function dataPage(state) {
  const query = (state.dataQuery ?? '').trim().toLowerCase();
  const rows = DATASETS.filter((d) => {
    if (!query) return true;
    return `${d.name} ${d.description}`.toLowerCase().includes(query);
  });
  const body = rows.length
    ? rows.map((d) => `
      <tr>
        <td><b>${d.name}</b><br><span class="small">${d.description}</span></td>
        <td class="num">${d.rows}</td>
        <td>${d.updated}</td>
        <td><a class="btn ghost" href="${d.file}" download>CSV ↓</a></td>
      </tr>`).join('')
    : '<tr><td colspan="4">No dataset matches that search.</td></tr>';
  return `
    <h1>Data &amp; methods</h1>
    <p class="lede">Download the figures behind every chart on this site as CSV
    files. Each file lists its source and the date it was published.</p>
    <div class="controls">
      <label for="data-search">Search datasets</label>
      <input type="search" id="data-search" placeholder="Try “population” or “prices”…" value="${state.dataQuery ?? ''}">
    </div>
    <table class="data">
      <thead><tr><th>Dataset</th><th class="num">Rows</th><th>Updated</th><th>Download</th></tr></thead>
      <tbody>${body}</tbody>
    </table>
    <h2>How the figures are made</h2>
    <div class="panel">
      <p><b>Population.</b> The register counts everyone usually resident on
      1 January, linked from tax, health and school records. Net migration is
      arrivals minus departures as recorded at the border and in registrations.</p>
      <p><b>GDP.</b> National accounts follow the System of National Accounts
      2008. Real GDP is in 2020 prices; the annual average exchange rate is
      AKr 1 = $0.94.</p>
      <p><b>Labour.</b> The Labour Force Survey interviews 12,000 households
      each quarter; the unemployment rate is the ILO definition (without work,
      available to start within two weeks, and actively seeking work).</p>
      <p><b>Prices.</b> The CPI tracks a basket of 620 goods and services
      priced monthly in 84 towns. The basket is reweighted every January.</p>
    </div>
    <h2>About this site</h2>
    <p class="lede">Aldermere in Numbers is published by the ${COUNTRY.office},
    Port Halden. Aldermere is a fictional country created for this demonstration
    site; its figures are invented, internally consistent, and shown with their
    source and year so a visitor can judge each number on its own terms.
    Corrections: write to <b>corrections@aldermere-stats.example</b>.</p>`;
}

// ---------------------------------------------------------------- release

export function releasePage(slug) {
  const rel = RELEASES.find((r) => r.slug === slug);
  if (!rel) return notFound();
  return `
    <p><a href="#/">← All releases</a></p>
    <span class="badge">Statistical release</span>
    <h1>${rel.title}</h1>
    <p class="small">${rel.date} · ${COUNTRY.office}</p>
    <p class="lede">${rel.summary}</p>
    ${rel.body.map((p) => `<p>${p}</p>`).join('')}
    ${sourceLine(rel.source, 2025)}
    <p><a class="btn" href="#/data">Download the data →</a></p>`;
}

// ---------------------------------------------------------------- 404

export function notFound() {
  return `
    <div class="notfound">
      <h1>Page not found</h1>
      <p class="lede">That page is not part of this site. Try one of the sections above.</p>
      <p><a class="btn" href="#/">Back to the overview</a></p>
    </div>`;
}
