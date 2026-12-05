/* WMO weather codes (used by Open-Meteo) -> i18n key + icon */
export function describeWeather(code) {
  if (code === 0) return { key: 'wc.clear', icon: '☀️' };
  if (code === 1 || code === 2) return { key: 'wc.partly', icon: '🌤️' };
  if (code === 3) return { key: 'wc.cloudy', icon: '☁️' };
  if (code === 45 || code === 48) return { key: 'wc.fog', icon: '🌫️' };
  if (code >= 51 && code <= 57) return { key: 'wc.drizzle', icon: '🌦️' };
  if (code >= 61 && code <= 67) return { key: 'wc.rain', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { key: 'wc.snow', icon: '❄️' };
  if (code >= 80 && code <= 82) return { key: 'wc.showers', icon: '🌦️' };
  if (code === 85 || code === 86) return { key: 'wc.snowshowers', icon: '🌨️' };
  if (code >= 95 && code <= 99) return { key: 'wc.storm', icon: '⛈️' };
  return { key: 'wc.unknown', icon: '🌡️' };
}
