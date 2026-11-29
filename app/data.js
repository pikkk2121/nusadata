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
  { id: 'pop', label: 'Population', value: '287.2M', detail: '4th most populous country in the world', year: '2026', source: 'BPS' },
  { id: 'gdp', label: 'GDP (nominal)', value: 'US$1.45T', detail: 'Rp23,821 trillion · 16th largest economy', year: '2025', source: 'BPS / IMF' },
  { id: 'growth', label: 'GDP growth', value: '5.47%', detail: 'Real growth, year on year, Q3', year: 'Q3 2026', source: 'BPS' },
  { id: 'gdppc', label: 'GDP per capita', value: 'US$5,083', detail: 'Rp83.7 million per person', year: '2025', source: 'BPS' },
  { id: 'inflation', label: 'Inflation', value: '3.23%', detail: 'Consumer prices, year on year, October', year: 'Oct 2026', source: 'BPS' },
  { id: 'unemp', label: 'Unemployment', value: '4.75%', detail: 'Open unemployment rate (TPT)', year: 'Aug 2026', source: 'BPS' },
  { id: 'poverty', label: 'Poverty rate', value: '8.07%', detail: 'About 22.9 million people', year: 'Mar 2026', source: 'BPS' },
  { id: 'life', label: 'Life expectancy', value: '71.3 yrs', detail: 'At birth', year: '2024', source: 'World Bank' },
];

// Real GDP growth, % per year (BPS). Quarterly, year on year — the latest
// full-year figure is 5.11% for 2025; 2026 quarters run through Q3.
export const GROWTH = [
  { year: 'Q1 ’25', value: 4.87 }, { year: 'Q2 ’25', value: 5.12 },
  { year: 'Q3 ’25', value: 5.04 }, { year: 'Q4 ’25', value: 5.39 },
  { year: 'Q1 ’26', value: 5.61 }, { year: 'Q2 ’26', value: 5.29 },
  { year: 'Q3 ’26', value: 5.47 },
];

// Consumer-price inflation, year on year, % by month (BPS)
export const INFLATION = [
  { year: 'Jan', value: 3.55 }, { year: 'Feb', value: 4.76 },
  { year: 'Mar', value: 3.48 }, { year: 'Apr', value: 2.42 },
  { year: 'May', value: 3.08 }, { year: 'Jun', value: 3.34 },
  { year: 'Jul', value: 2.88 }, { year: 'Aug', value: 3.19 },
  { year: 'Sep', value: 3.28 }, { year: 'Oct', value: 3.23 },
];

// Poverty rate, March, % of population (BPS)
export const POVERTY = [
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 }, { year: 2026, value: 8.07 },
];

// Open unemployment rate (TPT), August, % of labour force (BPS)
export const UNEMPLOYMENT = [
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.45 }, { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 }, { year: 2026, value: 4.75 },
];

// Population, millions, mid-year (BPS; 2020 is the census count)
export const POPULATION = [
  { year: 2020, value: 270.2 }, { year: 2021, value: 273.9 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 }, { year: 2025, value: 284.4 },
  { year: 2026, value: 287.2 },
];

// Geography: land area and population density (BPS, 2026). Kept as named
// constants so the figures are defined once and reused below.
export const LAND_AREA_KM2 = 1916907;
export const DENSITY_PER_KM2 = 150;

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

// GDP by sector, % of GDP (World Bank, 2024). The four shares add to
// 100%: the last slice is net taxes on products (taxes minus subsidies).
export const SECTORS = [
  { name: 'Services', value: 43.8 },
  { name: 'Industry', value: 39.3 },
  { name: 'Agriculture', value: 12.6 },
  { name: 'Net taxes on products', value: 4.3 },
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
  exportsGoods: { value: 'US$27.59B', year: 'Sep 2026', source: 'BPS' },
  importsGoods: { value: 'US$24.23B', year: 'Sep 2026', source: 'BPS' },
  surplusGoods: { value: 'US$3.36B', year: 'Sep 2026', source: 'BPS' },
  surplusCumulative: { value: 'US$10.61B', year: 'Jan–Sep 2026', source: 'BPS' },
  reserves: { value: 'US$146.8B', year: 'Oct 2026', source: 'Bank Indonesia' },
  reservesNow: { value: 'US$146.8B', year: 'Oct 2026', source: 'Bank Indonesia' },
};

// Main export partners, % of exports (CIA World Factbook, 2023)
export const PARTNERS = [
  { name: 'China', value: 24 },
  { name: 'United States', value: 9 },
  { name: 'India', value: 8 },
  { name: 'Japan', value: 8 },
  { name: 'Singapore', value: 5 },
];

// Provincial minimum wage (UMP), rupiah per month (Ministry of Manpower, 2026;
// set by governor decree under PP 49/2025, effective 1 January 2026).
// All 38 provinces, highest first. West Java (Rp2,317,601) is the lowest in
// the country in 2026; DKI Jakarta (Rp5,729,876) the highest. Aceh held its
// 2025 level (Rp3,685,616) after the December 2025 disaster.
export const UMP = [
  { province: 'DKI Jakarta', wage: 5729876 },
  { province: 'Highland Papua', wage: 4508714 },
  { province: 'South Papua', wage: 4508100 },
  { province: 'Papua', wage: 4436283 },
  { province: 'Central Papua', wage: 4285848 },
  { province: 'Bangka Belitung Islands', wage: 4035000 },
  { province: 'North Sulawesi', wage: 4002630 },
  { province: 'South Sumatra', wage: 3942963 },
  { province: 'South Sulawesi', wage: 3921088 },
  { province: 'Riau Islands', wage: 3879520 },
  { province: 'West Papua', wage: 3841000 },
  { province: 'Riau', wage: 3780495 },
  { province: 'North Kalimantan', wage: 3775243 },
  { province: 'Southwest Papua', wage: 3766000 },
  { province: 'East Kalimantan', wage: 3762431 },
  { province: 'South Kalimantan', wage: 3725000 },
  { province: 'Central Kalimantan', wage: 3686138 },
  { province: 'Aceh', wage: 3685616 },
  { province: 'North Maluku', wage: 3510240 },
  { province: 'Jambi', wage: 3471497 },
  { province: 'Gorontalo', wage: 3405144 },
  { province: 'Maluku', wage: 3334490 },
  { province: 'West Sulawesi', wage: 3315934 },
  { province: 'Southeast Sulawesi', wage: 3306496 },
  { province: 'North Sumatra', wage: 3228949 },
  { province: 'Bali', wage: 3207459 },
  { province: 'West Sumatra', wage: 3182955 },
  { province: 'Central Sulawesi', wage: 3179565 },
  { province: 'Banten', wage: 3100881 },
  { province: 'West Kalimantan', wage: 3054552 },
  { province: 'Lampung', wage: 3047734 },
  { province: 'Bengkulu', wage: 2827250 },
  { province: 'West Nusa Tenggara', wage: 2673861 },
  { province: 'East Nusa Tenggara', wage: 2455898 },
  { province: 'East Java', wage: 2446880 },
  { province: 'Yogyakarta', wage: 2417495 },
  { province: 'Central Java', wage: 2327386 },
  { province: 'West Java', wage: 2317601 },
];

export const SOCIETY = [
  { label: 'Internet users', value: '229.4M', detail: '80.7% of the population', year: '2025', source: 'APJII' },
  { label: 'Human Development Index', value: '0.728', detail: 'High human development', year: '2023', source: 'UNDP' },
  { label: 'Adult literacy', value: '96.0%', detail: 'Ages 15 and over', year: '2020', source: 'World Bank' },
  { label: 'Fertility rate', value: '2.12', detail: 'Births per woman', year: '2024', source: 'World Bank' },
  { label: 'Population density', value: `${DENSITY_PER_KM2}/km²`, detail: `Land area ${LAND_AREA_KM2.toLocaleString('en-US')} km²`, year: '2026', source: 'BPS' },
  { label: 'Average wage', value: 'Rp3.42M', detail: 'Average monthly wage of workers', year: 'Aug 2026', source: 'BPS' },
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
