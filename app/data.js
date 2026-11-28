// NusaData — figures for Indonesia. Every number was read from an official
// source (BPS, World Bank, IMF, Bank Indonesia, APJII, Dukcapil, Ministry of
// Manpower) and checked 28–29 November 2026. Each figure carries its year
// and its source; nothing here is estimated by this site.

export const META = {
  country: 'Indonesia',
  tagline: 'Angka resmi Indonesia, dalam satu tempat.',
  checked: 'Figures checked 28–29 November 2026',
  note: 'Sources are named on every figure. BPS is Badan Pusat Statistik (Statistics Indonesia).',
};

export const HEADLINE = [
  { id: 'pop', label: 'Population', value: '284.4M', detail: '4th most populous country in the world', year: '2025', source: 'BPS' },
  { id: 'gdp', label: 'GDP (nominal)', value: 'US$1.45T', detail: 'Rp23,821 trillion · 16th largest economy', year: '2025', source: 'BPS / IMF' },
  { id: 'growth', label: 'GDP growth', value: '5.11%', detail: 'Real growth, year on year', year: '2025', source: 'BPS' },
  { id: 'gdppc', label: 'GDP per capita', value: 'US$5,083', detail: 'Rp83.7 million per person', year: '2025', source: 'BPS' },
  { id: 'inflation', label: 'Inflation', value: '2.92%', detail: 'Consumer prices, year on year, December', year: '2025', source: 'BPS' },
  { id: 'unemp', label: 'Unemployment', value: '4.85%', detail: 'Open unemployment rate (TPT)', year: 'Aug 2025', source: 'BPS' },
  { id: 'poverty', label: 'Poverty rate', value: '8.47%', detail: 'About 24.1 million people', year: 'Mar 2025', source: 'BPS' },
  { id: 'life', label: 'Life expectancy', value: '71.3 yrs', detail: 'At birth', year: '2024', source: 'World Bank' },
];

// Real GDP growth, % per year (BPS)
export const GROWTH = [
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// Consumer-price inflation, December year on year, % (BPS)
export const INFLATION = [
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  { year: 2025, value: 2.92 },
];

// Poverty rate, March, % of population (BPS)
export const POVERTY = [
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
];

// Open unemployment rate (TPT), August, % of labour force (BPS)
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.45 }, { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

// Population, millions, mid-year (BPS; 2020 is the census count)
export const POPULATION = [
  { year: 2020, value: 270.2 }, { year: 2021, value: 273.9 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 }, { year: 2025, value: 284.4 },
];

// Geography: land area and population density (BPS, 2025). Kept as named
// constants so the figures are defined once and reused below.
export const LAND_AREA_KM2 = 1916907;
export const DENSITY_PER_KM2 = 149;

// Age structure, % of population (World Bank, 2025)
export const AGE = [
  { group: '0–14 years', value: 24.6 },
  { group: '15–64 years', value: 67.9 },
  { group: '65+ years', value: 7.5 },
];

// Largest provinces, millions, mid-2025 (BPS)
export const PROVINCES = [
  { name: 'West Java', pop: 50.76, capital: 'Bandung' },
  { name: 'East Java', pop: 42.09, capital: 'Surabaya' },
  { name: 'Central Java', pop: 38.23, capital: 'Semarang' },
  { name: 'North Sumatra', pop: 15.79, capital: 'Medan' },
  { name: 'Banten', pop: 12.54, capital: 'Serang' },
  { name: 'Jakarta', pop: 10.68, capital: 'Central Jakarta' },
  { name: 'Lampung', pop: 9.52, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', pop: 8.93, capital: 'Palembang' },
];

// Share of national population by island group, % (Dukcapil, 2025)
export const ISLANDS = [
  { name: 'Java', value: 55.6 },
  { name: 'Sumatra', value: 21.9 },
  { name: 'Sulawesi', value: 7.4 },
  { name: 'Kalimantan', value: 6.2 },
  { name: 'Bali & Nusa Tenggara', value: 5.6 },
  { name: 'Papua', value: 2.0 },
  { name: 'Maluku', value: 1.2 },
];

// GDP by sector, % of GDP (World Bank, 2024)
export const SECTORS = [
  { name: 'Services', value: 43.8 },
  { name: 'Industry', value: 39.3 },
  { name: 'Agriculture', value: 12.6 },
];

// GDP by expenditure, % of GDP (CIA World Factbook, 2024)
export const EXPENDITURE = [
  { name: 'Household consumption', value: 55.4 },
  { name: 'Investment (fixed capital)', value: 29.1 },
  { name: 'Exports of goods & services', value: 22.2 },
  { name: 'Government consumption', value: 7.7 },
  { name: 'Imports of goods & services', value: -20.4 },
];

export const TRADE = {
  exportsGoods: { value: 'US$266.3B', year: '2024', source: 'BPS' },
  importsGoods: { value: 'US$235.2B', year: '2024', source: 'BPS' },
  surplusGoods: { value: 'US$31.0B', year: '2024', source: 'BPS' },
  exportsServices: { value: 'US$300.9B', year: '2024', source: 'CIA World Factbook', note: 'Goods and services together' },
  reserves: { value: 'US$155.7B', year: 'Dec 2024', source: 'Bank Indonesia' },
  reservesNow: { value: 'US$150.1B', year: 'Nov 2025', source: 'Bank Indonesia' },
};

// Main export partners, % of exports (CIA World Factbook, 2023)
export const PARTNERS = [
  { name: 'China', value: 24 },
  { name: 'United States', value: 9 },
  { name: 'India', value: 8 },
  { name: 'Japan', value: 8 },
  { name: 'Singapore', value: 5 },
];

// Provincial minimum wage (UMP), rupiah per month (Ministry of Manpower, 2025)
export const UMP = [
  { province: 'DKI Jakarta', wage: 5396761 },
  { province: 'Papua', wage: 4285850 },
  { province: 'Bali', wage: 2996560 },
  { province: 'Banten', wage: 2905119 },
  { province: 'East Java', wage: 2305985 },
  { province: 'West Java', wage: 2191238 },
  { province: 'Central Java', wage: 2169349 },
];

export const SOCIETY = [
  { label: 'Internet users', value: '229.4M', detail: '80.7% of the population', year: '2025', source: 'APJII' },
  { label: 'Human Development Index', value: '0.728', detail: 'High human development', year: '2023', source: 'UNDP' },
  { label: 'Adult literacy', value: '96.0%', detail: 'Ages 15 and over', year: '2020', source: 'World Bank' },
  { label: 'Fertility rate', value: '2.12', detail: 'Births per woman', year: '2024', source: 'World Bank' },
  { label: 'Population density', value: `${DENSITY_PER_KM2}/km²`, detail: `Land area ${LAND_AREA_KM2.toLocaleString('en-US')} km²`, year: '2025', source: 'BPS' },
  { label: 'Labour-force participation', value: '70.59%', detail: 'Share of working-age population', year: 'Aug 2025', source: 'BPS' },
];

export const SOURCES = [
  { org: 'BPS — Statistics Indonesia', what: 'Population, GDP, growth, inflation, unemployment, poverty, prices', site: 'bps.go.id' },
  { org: 'World Bank — World Development Indicators', what: 'Life expectancy, literacy, fertility, sector shares, Gini', site: 'data.worldbank.org' },
  { org: 'IMF — World Economic Outlook', what: 'GDP in US dollars, 2025 outlook', site: 'imf.org' },
  { org: 'Bank Indonesia', what: 'Foreign-exchange reserves, policy rate (BI-Rate)', site: 'bi.go.id' },
  { org: 'APJII', what: 'Internet users and penetration', site: 'apjii.or.id' },
  { org: 'Dukcapil, Ministry of Home Affairs', what: 'Population by island group', site: 'dukcapil.kemendagri.go.id' },
  { org: 'Ministry of Manpower', what: 'Provincial minimum wages (UMP)', site: 'kemnaker.go.id' },
  { org: 'UNDP', what: 'Human Development Index', site: 'hdr.undp.org' },
  { org: 'CIA World Factbook', what: 'GDP by expenditure, export partners', site: 'cia.gov' },
];
