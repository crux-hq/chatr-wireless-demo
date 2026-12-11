import { CANADIAN_CITY_ROWS } from '@/lib/data/canadian-cities';
import { CANADIAN_PROVINCES, type ProvinceCode } from '@/lib/mock/provinces';

export type CanadianCity = {
  name: string;
  province: ProvinceCode;
  lat: number;
  lng: number;
};

/** Every Canadian city and town in the generated dataset (about 1,000 places). */
export const CANADIAN_CITIES: CanadianCity[] = CANADIAN_CITY_ROWS.map(([name, province, lat, lng]) => ({
  name,
  province: province as ProvinceCode,
  lat,
  lng,
}));

/**
 * The dataset has no population figures, so the biggest cities get a nudge
 * when search results tie (typing "Van" should show Vancouver first).
 */
const MAJOR_CITIES = [
  'Toronto|ON', 'Montréal|QC', 'Calgary|AB', 'Ottawa|ON', 'Edmonton|AB', 'Winnipeg|MB', 'Mississauga|ON',
  'Vancouver|BC', 'Brampton|ON', 'Hamilton|ON', 'Surrey|BC', 'Québec|QC', 'Halifax|NS', 'Laval|QC', 'London|ON',
  'Markham|ON', 'Vaughan|ON', 'Gatineau|QC', 'Saskatoon|SK', 'Kitchener|ON', 'Longueuil|QC', 'Burnaby|BC',
  'Windsor|ON', 'Regina|SK', 'Oakville|ON', 'Richmond|BC', 'Richmond Hill|ON', 'Burlington|ON', 'Oshawa|ON',
  'Sherbrooke|QC', 'Greater Sudbury|ON', 'Abbotsford|BC', 'Lévis|QC', 'Coquitlam|BC', 'Barrie|ON', 'Saguenay|QC',
  'Kelowna|BC', 'Guelph|ON', 'Trois-Rivières|QC', 'Whitby|ON', 'Cambridge|ON', 'St. Catharines|ON', 'Milton|ON',
  'Kingston|ON', 'Ajax|ON', 'Waterloo|ON', 'Terrebonne|QC', "St. John's|NL", 'Thunder Bay|ON', 'Brantford|ON',
  'Red Deer|AB', 'Nanaimo|BC', 'Lethbridge|AB', 'Kamloops|BC', 'Saint-Jean-sur-Richelieu|QC', 'Niagara Falls|ON',
  'Victoria|BC', 'Fredericton|NB', 'Moncton|NB', 'Saint John|NB', 'Charlottetown|PE', 'Whitehorse|YT',
  'Yellowknife|NT', 'Iqaluit|NU',
];
const MAJOR_RANK = new Map(MAJOR_CITIES.map((key, index) => [key, index]));
const majorRank = (city: CanadianCity) => MAJOR_RANK.get(`${city.name}|${city.province}`) ?? MAJOR_CITIES.length;

/** Demo stand-in for the device location (downtown Toronto). */
export const DEMO_USER_LOCATION = { lat: 43.6487, lng: -79.3854 };

export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export type CityWithDistance = CanadianCity & { distanceKm: number };

export function getNearestCities(
  origin: { lat: number; lng: number } = DEMO_USER_LOCATION,
  limit = 6,
): CityWithDistance[] {
  return CANADIAN_CITIES.map((city) => ({ ...city, distanceKm: Math.round(distanceKm(origin, city)) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

/** A province's cities, biggest first, then A to Z. */
export function getCitiesInProvince(code: ProvinceCode): CanadianCity[] {
  return CANADIAN_CITIES.filter((city) => city.province === code).sort(
    (a, b) => majorRank(a) - majorRank(b) || a.name.localeCompare(b.name, 'fr'),
  );
}

export function findCity(name: string, province: string): CanadianCity | undefined {
  const key = normalizeSearch(name);
  return CANADIAN_CITIES.find((city) => city.province === province && normalizeSearch(city.name) === key);
}

/**
 * 0 = the name starts with the query, 1 = a later word does ("John" finds
 * "Saint John", "Laurent" finds "Saint-Laurent"), -1 = no match. Matches in
 * the middle of a word are left out: with 1,000+ places they are mostly noise.
 */
export function matchRank(text: string, query: string): number {
  const haystack = normalizeSearch(text);
  const needle = normalizeSearch(query);
  if (!needle) return 0;
  if (haystack.startsWith(needle)) return 0;
  return haystack.includes(` ${needle}`) || haystack.includes(`-${needle}`) ? 1 : -1;
}

export function searchProvinces(query: string, locale: 'en' | 'fr') {
  const needle = normalizeSearch(query);
  if (!needle) return [];
  return CANADIAN_PROVINCES.map((province) => {
    const name = locale === 'fr' ? province.nameFr : province.nameEn;
    const rank = normalizeSearch(province.code) === needle ? 0 : matchRank(name, query);
    return { ...province, name, rank };
  })
    .filter((province) => province.rank >= 0)
    .sort((a, b) => a.rank - b.rank);
}

export function searchCities(query: string, province?: ProvinceCode | null, limit = 8): CanadianCity[] {
  const pool = province ? getCitiesInProvince(province) : CANADIAN_CITIES;
  if (!normalizeSearch(query)) return pool;
  return pool
    .map((city) => ({ city, rank: matchRank(city.name, query) }))
    .filter((entry) => entry.rank >= 0)
    .sort((a, b) => a.rank - b.rank || majorRank(a.city) - majorRank(b.city))
    .slice(0, limit)
    .map((entry) => entry.city);
}

/** Splits a label around the first match so the matched part can be bolded. */
export function splitMatch(text: string, query: string): [string, string, string] {
  const needle = normalizeSearch(query);
  const index = needle ? normalizeSearch(text).indexOf(needle) : -1;
  if (index < 0) return [text, '', ''];
  return [text.slice(0, index), text.slice(index, index + needle.length), text.slice(index + needle.length)];
}
