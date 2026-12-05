import { request, buildUrl, ApiError } from './apiClient.js';

const GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST = 'https://api.open-meteo.com/v1/forecast';

/* Returns up to 5 Indian places, best match first. Open-Meteo omits `results` when nothing matches. */
export async function searchCities(query, { signal, lang = 'en' } = {}) {
  const url = buildUrl(GEO, { name: query, count: 5, language: lang === 'hi' ? 'hi' : 'en', country_code: 'IN', format: 'json' });
  const data = await request(url, { signal });
  if (!data || typeof data !== 'object') throw new ApiError('PARSE', 'Unexpected geocoding response');
  if (!Array.isArray(data.results) || data.results.length === 0) {
    throw new ApiError('NOT_FOUND', 'No matching city', { status: 404 });
  }
  const seen = new Set();
  const places = [];
  for (const r of data.results) {
    if (typeof r.name !== 'string' || !Number.isFinite(r.latitude) || !Number.isFinite(r.longitude)) continue;
    const label = [r.name, r.admin1 && r.admin1 !== r.name ? r.admin1 : ''].filter(Boolean).join(', ');
    if (seen.has(label)) continue;
    seen.add(label);
    places.push({ name: r.name, label, latitude: r.latitude, longitude: r.longitude });
  }
  if (places.length === 0) throw new ApiError('PARSE', 'No usable places in response');
  return places;
}

export const isPlace = (p) =>
  !!p && typeof p.label === 'string' && Number.isFinite(p.latitude) && Number.isFinite(p.longitude);

export async function getForecast(place, { signal } = {}) {
  const url = buildUrl(FORECAST, {
    latitude: place.latitude, longitude: place.longitude,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto', forecast_days: 5,
  });
  const d = await request(url, { signal });
  const c = d?.current;
  const day = d?.daily;
  if (!c || !day || !Array.isArray(day.time) || !Array.isArray(day.weather_code) ||
      !Array.isArray(day.temperature_2m_max) || !Array.isArray(day.temperature_2m_min)) {
    throw new ApiError('PARSE', 'Unexpected forecast response');
  }
  return {
    current: { temp: c.temperature_2m, feels: c.apparent_temperature, humidity: c.relative_humidity_2m, wind: c.wind_speed_10m, code: c.weather_code },
    days: day.time.map((date, i) => ({
      date, code: day.weather_code[i], max: day.temperature_2m_max[i], min: day.temperature_2m_min[i],
      rain: day.precipitation_probability_max?.[i],
    })),
  };
}
