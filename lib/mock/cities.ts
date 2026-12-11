import { CANADIAN_PROVINCES, type ProvinceCode } from '@/lib/mock/provinces';

export type CanadianCity = {
  name: string;
  province: ProvinceCode;
  lat: number;
  lng: number;
};

/** Demo city list: the larger cities in each province, with rough coordinates. */
export const CANADIAN_CITIES: CanadianCity[] = [
  { name: 'Calgary', province: 'AB', lat: 51.045, lng: -114.057 },
  { name: 'Edmonton', province: 'AB', lat: 53.546, lng: -113.494 },
  { name: 'Red Deer', province: 'AB', lat: 52.269, lng: -113.811 },
  { name: 'Lethbridge', province: 'AB', lat: 49.694, lng: -112.833 },
  { name: 'St. Albert', province: 'AB', lat: 53.633, lng: -113.626 },
  { name: 'Vancouver', province: 'BC', lat: 49.283, lng: -123.121 },
  { name: 'Surrey', province: 'BC', lat: 49.191, lng: -122.849 },
  { name: 'Burnaby', province: 'BC', lat: 49.249, lng: -122.98 },
  { name: 'Richmond', province: 'BC', lat: 49.166, lng: -123.134 },
  { name: 'Victoria', province: 'BC', lat: 48.428, lng: -123.366 },
  { name: 'Kelowna', province: 'BC', lat: 49.888, lng: -119.496 },
  { name: 'Winnipeg', province: 'MB', lat: 49.895, lng: -97.138 },
  { name: 'Brandon', province: 'MB', lat: 49.848, lng: -99.95 },
  { name: 'Steinbach', province: 'MB', lat: 49.526, lng: -96.684 },
  { name: 'Thompson', province: 'MB', lat: 55.743, lng: -97.855 },
  { name: 'Moncton', province: 'NB', lat: 46.088, lng: -64.778 },
  { name: 'Saint John', province: 'NB', lat: 45.273, lng: -66.063 },
  { name: 'Fredericton', province: 'NB', lat: 45.964, lng: -66.643 },
  { name: 'Dieppe', province: 'NB', lat: 46.098, lng: -64.722 },
  { name: "St. John's", province: 'NL', lat: 47.561, lng: -52.712 },
  { name: 'Mount Pearl', province: 'NL', lat: 47.519, lng: -52.806 },
  { name: 'Corner Brook', province: 'NL', lat: 48.951, lng: -57.952 },
  { name: 'Gander', province: 'NL', lat: 48.954, lng: -54.61 },
  { name: 'Halifax', province: 'NS', lat: 44.649, lng: -63.575 },
  { name: 'Dartmouth', province: 'NS', lat: 44.671, lng: -63.577 },
  { name: 'Sydney', province: 'NS', lat: 46.136, lng: -60.194 },
  { name: 'Truro', province: 'NS', lat: 45.365, lng: -63.286 },
  { name: 'Toronto', province: 'ON', lat: 43.653, lng: -79.383 },
  { name: 'Ottawa', province: 'ON', lat: 45.421, lng: -75.697 },
  { name: 'Mississauga', province: 'ON', lat: 43.589, lng: -79.644 },
  { name: 'Brampton', province: 'ON', lat: 43.731, lng: -79.762 },
  { name: 'Hamilton', province: 'ON', lat: 43.255, lng: -79.871 },
  { name: 'London', province: 'ON', lat: 42.984, lng: -81.245 },
  { name: 'Markham', province: 'ON', lat: 43.856, lng: -79.337 },
  { name: 'Vaughan', province: 'ON', lat: 43.837, lng: -79.508 },
  { name: 'Kitchener', province: 'ON', lat: 43.451, lng: -80.493 },
  { name: 'Windsor', province: 'ON', lat: 42.315, lng: -83.036 },
  { name: 'Charlottetown', province: 'PE', lat: 46.238, lng: -63.131 },
  { name: 'Summerside', province: 'PE', lat: 46.395, lng: -63.79 },
  { name: 'Stratford', province: 'PE', lat: 46.217, lng: -63.089 },
  { name: 'Montréal', province: 'QC', lat: 45.502, lng: -73.567 },
  { name: 'Québec City', province: 'QC', lat: 46.813, lng: -71.208 },
  { name: 'Laval', province: 'QC', lat: 45.607, lng: -73.712 },
  { name: 'Gatineau', province: 'QC', lat: 45.477, lng: -75.701 },
  { name: 'Longueuil', province: 'QC', lat: 45.531, lng: -73.518 },
  { name: 'Sherbrooke', province: 'QC', lat: 45.404, lng: -71.893 },
  { name: 'Saskatoon', province: 'SK', lat: 52.133, lng: -106.67 },
  { name: 'Regina', province: 'SK', lat: 50.445, lng: -104.619 },
  { name: 'Prince Albert', province: 'SK', lat: 53.203, lng: -105.753 },
  { name: 'Moose Jaw', province: 'SK', lat: 50.393, lng: -105.551 },
  { name: 'Yellowknife', province: 'NT', lat: 62.454, lng: -114.372 },
  { name: 'Hay River', province: 'NT', lat: 60.816, lng: -115.799 },
  { name: 'Inuvik', province: 'NT', lat: 68.36, lng: -133.723 },
  { name: 'Iqaluit', province: 'NU', lat: 63.749, lng: -68.522 },
  { name: 'Rankin Inlet', province: 'NU', lat: 62.809, lng: -92.085 },
  { name: 'Arviat', province: 'NU', lat: 61.108, lng: -94.059 },
  { name: 'Whitehorse', province: 'YT', lat: 60.721, lng: -135.057 },
  { name: 'Dawson City', province: 'YT', lat: 64.06, lng: -139.433 },
  { name: 'Watson Lake', province: 'YT', lat: 60.063, lng: -128.71 },
];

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

export function getCitiesInProvince(code: ProvinceCode): CanadianCity[] {
  return CANADIAN_CITIES.filter((city) => city.province === code);
}

export function findCity(name: string, province: string): CanadianCity | undefined {
  const key = normalizeSearch(name);
  return CANADIAN_CITIES.find((city) => city.province === province && normalizeSearch(city.name) === key);
}

/** 0 = starts with the query, 1 = a later word starts with it, 2 = contains it, -1 = no match. */
export function matchRank(text: string, query: string): number {
  const haystack = normalizeSearch(text);
  const needle = normalizeSearch(query);
  if (!needle) return 0;
  if (haystack.startsWith(needle)) return 0;
  if (haystack.includes(` ${needle}`)) return 1;
  return haystack.includes(needle) ? 2 : -1;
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
    .sort((a, b) => a.rank - b.rank)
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
