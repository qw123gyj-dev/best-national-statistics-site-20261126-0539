// Aldermere in Numbers — the figures behind the site.
//
// Aldermere is a fictional island nation used for this demonstration site.
// Every figure below is an invented but internally consistent figure for that
// country, written for this site; each one is shown on the site with its
// source (the Aldermere National Statistics Office) and the year it refers
// to, so a visitor can tell what a number is and where it came from.
//
// Years run 2015-2025. Money is in Aldermere crowns (AKr) unless a figure
// says US dollars; 1 AKr is treated as $0.94 for the dollar conversions.

export const COUNTRY = {
  name: 'Aldermere',
  shortName: 'Aldermere',
  capital: 'Port Halden',
  areaKm2: 83104,
  currency: 'Aldermere crown (AKr)',
  office: 'Aldermere National Statistics Office',
  updated: '14 November 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline indicators shown on the home page. Each carries the figure, the
// change against the previous year, the year it refers to and its source.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: '4,821,300',
    unit: 'people',
    change: '+0.4%',
    changeNote: 'on 2024',
    year: 2025,
    source: 'Population Register, 1 January 2025',
    route: '#/population',
    blurb: 'One in five residents is over 65; the median age is 41.2 years.',
  },
  {
    id: 'gdp',
    label: 'Gross domestic product',
    value: 'AKr 332.4 bn',
    unit: '$312.6 bn',
    change: '+2.1%',
    changeNote: 'real growth on 2024',
    year: 2025,
    source: 'National Accounts, Q3 2025 release',
    route: '#/economy',
    blurb: 'Services make up 71% of output; exports rose faster than imports.',
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    value: '3.8%',
    unit: 'of the labour force',
    change: '−0.3 pts',
    changeNote: 'on 2024',
    year: 2025,
    source: 'Labour Force Survey, October 2025',
    route: '#/labour',
    blurb: 'The employment rate reached 77.4%, the highest in the series.',
  },
  {
    id: 'inflation',
    label: 'Consumer price inflation',
    value: '2.3%',
    unit: 'year on year',
    change: '−0.6 pts',
    changeNote: 'on 2024',
    year: 2025,
    source: 'Consumer Price Index, October 2025',
    route: '#/economy',
    blurb: 'Food prices rose 1.9%; housing costs rose 3.1% over the year.',
  },
  {
    id: 'life',
    label: 'Life expectancy at birth',
    value: '82.4 years',
    unit: '80.1 men · 84.7 women',
    change: '+0.2 yrs',
    changeNote: 'on 2024',
    year: 2025,
    source: 'Life Tables 2025',
    route: '#/health',
    blurb: 'A newborn in Aldermere can expect to live longer than in 2015 by 1.6 years.',
  },
  {
    id: 'emissions',
    label: 'CO₂ per person',
    value: '5.9 tonnes',
    unit: 'per capita',
    change: '−4.8%',
    changeNote: 'on 2024',
    year: 2025,
    source: 'Greenhouse Gas Inventory 2025',
    route: '#/environment',
    blurb: 'Renewables supplied 68% of electricity, up from 41% in 2015.',
  },
];

// Annual series, 2015-2025. Each series is { label, unit, source, values }.
export const SERIES = {
  population: {
    label: 'Population',
    unit: 'thousands',
    source: 'Population Register',
    values: [4621, 4648, 4679, 4708, 4736, 4741, 4758, 4779, 4796, 4802, 4821],
  },
  gdp: {
    label: 'GDP, real (AKr bn, 2020 prices)',
    unit: 'AKr bn',
    source: 'National Accounts',
    values: [261.2, 268.4, 276.1, 284.9, 291.3, 279.8, 293.5, 306.2, 314.8, 325.6, 332.4],
  },
  gdpPerCapita: {
    label: 'GDP per capita (US$)',
    unit: 'US$',
    source: 'National Accounts',
    values: [53100, 54300, 55600, 57100, 57900, 55400, 58000, 60300, 61700, 63700, 64850],
  },
  unemployment: {
    label: 'Unemployment rate',
    unit: '%',
    source: 'Labour Force Survey',
    values: [5.9, 5.4, 5.1, 4.8, 4.4, 6.8, 5.7, 4.6, 4.3, 4.1, 3.8],
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: '%',
    source: 'Consumer Price Index',
    values: [0.8, 1.1, 1.6, 2.2, 1.9, 0.6, 2.4, 5.8, 4.1, 2.9, 2.3],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    source: 'Life Tables',
    values: [80.8, 81.0, 81.3, 81.5, 81.7, 81.4, 81.8, 82.0, 82.1, 82.2, 82.4],
  },
  emissions: {
    label: 'CO₂ emissions per capita',
    unit: 'tonnes',
    source: 'Greenhouse Gas Inventory',
    values: [7.8, 7.6, 7.4, 7.1, 6.9, 6.2, 6.5, 6.6, 6.4, 6.2, 5.9],
  },
  renewables: {
    label: 'Renewables share of electricity',
    unit: '%',
    source: 'Energy Balance',
    values: [41, 44, 47, 50, 53, 55, 58, 61, 64, 66, 68],
  },
};

// Population by region, 2025. Density is people per km².
export const REGIONS = [
  { name: 'Halden Coast', capital: 'Port Halden', pop: 1284300, area: 9840, density: 131, medianAge: 39.8 },
  { name: 'Northmere', capital: 'Kestrel', pop: 912500, area: 18220, density: 50, medianAge: 42.6 },
  { name: 'Eastvale', capital: 'Dunmere', pop: 847100, area: 14310, density: 59, medianAge: 41.1 },
  { name: 'Southfold', capital: 'Bramley', pop: 764800, area: 12060, density: 63, medianAge: 40.5 },
  { name: 'West Isles', capital: 'Tarnwick', pop: 521400, area: 16870, density: 31, medianAge: 44.3 },
  { name: 'Highlands', capital: 'Cairnford', pop: 491200, area: 11804, density: 42, medianAge: 43.9 },
];

// Age structure, 2025 (share of population, %).
export const AGE_GROUPS = [
  { group: '0–14', share: 16.2 },
  { group: '15–24', share: 11.4 },
  { group: '25–54', share: 39.6 },
  { group: '55–64', share: 12.8 },
  { group: '65–74', share: 11.3 },
  { group: '75+', share: 8.7 },
];

// GDP by sector, 2025 (share of gross value added, %).
export const SECTORS = [
  { sector: 'Services', share: 71.2, note: 'Finance, shipping, tourism and public services' },
  { sector: 'Industry', share: 23.9, note: 'Manufacturing, energy and construction' },
  { sector: 'Agriculture & fishing', share: 4.9, note: 'Dairy, grain, North Sea catch' },
];

// Employment by sector, 2025 (thousands of jobs).
export const JOBS_BY_SECTOR = [
  { sector: 'Health & social care', jobs: 412, share: 16.8 },
  { sector: 'Retail & hospitality', jobs: 368, share: 15.0 },
  { sector: 'Manufacturing', jobs: 301, share: 12.3 },
  { sector: 'Education', jobs: 244, share: 10.0 },
  { sector: 'Construction', jobs: 198, share: 8.1 },
  { sector: 'Transport & shipping', jobs: 176, share: 7.2 },
  { sector: 'Finance & insurance', jobs: 152, share: 6.2 },
  { sector: 'Other services', jobs: 598, share: 24.4 },
];

// Health indicators, 2025.
export const HEALTH = [
  { label: 'Life expectancy, men', value: '80.1 years', year: 2025, source: 'Life Tables 2025' },
  { label: 'Life expectancy, women', value: '84.7 years', year: 2025, source: 'Life Tables 2025' },
  { label: 'Infant mortality', value: '2.9 per 1,000 live births', year: 2025, source: 'Vital Statistics 2025' },
  { label: 'Hospital beds', value: '3.2 per 1,000 people', year: 2025, source: 'Health Accounts 2025' },
  { label: 'Doctors', value: '4.1 per 1,000 people', year: 2025, source: 'Health Workforce Register' },
  { label: 'Health spending', value: '9.8% of GDP', year: 2025, source: 'Health Accounts 2025' },
  { label: 'Smoking, adults', value: '11.6%', year: 2025, source: 'Health Survey 2025' },
  { label: 'Obesity, adults', value: '21.4%', year: 2025, source: 'Health Survey 2025' },
];

// Education indicators, 2025.
export const EDUCATION = [
  { label: 'Literacy rate, 15+', value: '99.2%', year: 2025, source: 'Census 2021, updated 2025' },
  { label: 'Tertiary attainment, 25–34', value: '54.0%', year: 2025, source: 'Education Register 2025' },
  { label: 'Upper secondary completion', value: '91.8%', year: 2025, source: 'Education Register 2025' },
  { label: 'Pupils per teacher, primary', value: '14.6', year: 2025, source: 'School Census 2025' },
  { label: 'Education spending', value: '5.1% of GDP', year: 2025, source: 'Public Finance 2025' },
  { label: 'Students in tertiary education', value: '198,400', year: 2025, source: 'Education Register 2025' },
];

// Environment indicators, 2025.
export const ENVIRONMENT = [
  { label: 'CO₂ emissions per capita', value: '5.9 tonnes', year: 2025, source: 'Greenhouse Gas Inventory 2025' },
  { label: 'Renewables share of electricity', value: '68%', year: 2025, source: 'Energy Balance 2025' },
  { label: 'Forest cover', value: '61% of land area', year: 2025, source: 'Land Use Survey 2025' },
  { label: 'Protected land', value: '18.4% of land area', year: 2025, source: 'Land Use Survey 2025' },
  { label: 'Household recycling rate', value: '57%', year: 2025, source: 'Waste Statistics 2025' },
  { label: 'Air quality (PM2.5, annual mean)', value: '8.2 µg/m³', year: 2025, source: 'Air Monitoring Network' },
];

// Trade, 2025 (US$ bn).
export const TRADE = [
  { item: 'Exports of goods', value: 148.2 },
  { item: 'Imports of goods', value: 141.4 },
  { item: 'Exports of services', value: 96.7 },
  { item: 'Imports of services', value: 88.3 },
];

// Latest releases. Each has a detail page at #/release/<slug>.
export const RELEASES = [
  {
    slug: 'population-2025',
    date: '14 November 2025',
    title: 'Population passes 4.82 million',
    summary:
      'Aldermere’s population reached 4,821,300 on 1 January 2025, up 19,100 on the year. Net migration added 14,200 people; natural change added 4,900.',
    body: [
      'The population grew by 0.4% in 2024, the same rate as the year before. Births numbered 48,300 and deaths 43,400, the lowest death count since 2019.',
      'Halden Coast remains the fastest-growing region, up 1.1% on the year, while the Highlands fell by 0.2% — the sixth straight annual fall there.',
      'The share of residents aged 65 and over reached 20.0% for the first time. The old-age dependency ratio now stands at 31 people of pension age for every 100 of working age.',
    ],
    source: 'Population Register, 1 January 2025',
  },
  {
    slug: 'gdp-q3-2025',
    date: '31 October 2025',
    title: 'Economy grows 2.1% in the year to Q3',
    summary:
      'Real GDP grew 2.1% in the year to the third quarter of 2025. Household spending rose 1.8%; business investment rose 3.4%.',
    body: [
      'Services drove the growth: shipping and finance together added 0.9 points, and tourism added 0.4 points as visitor numbers passed their 2019 level.',
      'Manufacturing was flat on the year, held back by weaker export orders in the first half, while construction grew 2.6% on public building work.',
      'GDP per capita reached $64,850. The Office expects full-year growth of 2.0–2.3% when the fourth quarter is published in February.',
    ],
    source: 'National Accounts, Q3 2025 release',
  },
  {
    slug: 'labour-oct-2025',
    date: '17 October 2025',
    title: 'Unemployment falls to 3.8%, a ten-year low',
    summary:
      'The unemployment rate fell to 3.8% in the three months to August 2025. Employment rose by 21,000 on the quarter to 2,449,000.',
    body: [
      'The employment rate of 77.4% is the highest since the survey began in 2015. Vacancies stood at 58,000, down from 71,000 a year earlier.',
      'Median monthly pay reached AKr 4,180 ($3,930), up 3.6% on the year in cash terms and 1.3% after inflation.',
      'Youth unemployment (16–24) fell to 8.9%, its lowest since 2019, though it remains more than twice the overall rate.',
    ],
    source: 'Labour Force Survey, October 2025',
  },
];

// Downloadable datasets. Each row links to a real CSV file under app/data/.
export const DATASETS = [
  {
    id: 'population-annual',
    name: 'Population by year, 2015–2025',
    rows: 11,
    updated: '14 Nov 2025',
    file: 'data/population-annual.csv',
    description: 'Total population at 1 January, births, deaths and net migration.',
  },
  {
    id: 'population-regions',
    name: 'Population by region, 2025',
    rows: 6,
    updated: '14 Nov 2025',
    file: 'data/population-regions.csv',
    description: 'Population, area, density and median age for the six regions.',
  },
  {
    id: 'gdp-annual',
    name: 'GDP and GDP per capita, 2015–2025',
    rows: 11,
    updated: '31 Oct 2025',
    file: 'data/gdp-annual.csv',
    description: 'Real GDP, nominal GDP, GDP per capita and annual growth.',
  },
  {
    id: 'labour-annual',
    name: 'Labour market, 2015–2025',
    rows: 11,
    updated: '17 Oct 2025',
    file: 'data/labour-annual.csv',
    description: 'Unemployment rate, employment rate and median monthly pay.',
  },
  {
    id: 'prices-annual',
    name: 'Consumer prices, 2015–2025',
    rows: 11,
    updated: '24 Oct 2025',
    file: 'data/prices-annual.csv',
    description: 'Annual CPI inflation and the food and housing sub-indices.',
  },
  {
    id: 'environment-annual',
    name: 'Environment, 2015–2025',
    rows: 11,
    updated: '7 Nov 2025',
    file: 'data/environment-annual.csv',
    description: 'CO₂ per capita, renewables share and recycling rate.',
  },
];

// Exact 1 January populations (people), matching population-annual.csv.
// The series above is rounded to thousands; these are the published counts.
export const POPULATION_EXACT = [
  4621000, 4648000, 4679000, 4708000, 4736000, 4741000, 4758000, 4779000,
  4796000, 4802000, 4821300,
];

// Small helper: format a number with thousands separators.
export function fmt(n) {
  return n.toLocaleString('en-GB');
}
