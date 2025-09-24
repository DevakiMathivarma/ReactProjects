// src/api/weatherApi.js
import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || "";
const BASE = "https://api.openweathermap.org/data/2.5";

// Mock fallback data used when API not available
const MOCK_CURRENT = {
  name: "Mock City",
  sys: { country: "MC" },
  main: { temp: 22.4, humidity: 56 },
  weather: [{ id: 800, main: "Clear", description: "clear sky", icon: "01d" }],
  wind: { speed: 2.1 }
};

const MOCK_FORECAST = {
  city: { name: "Mock City", country: "MC" },
  list: [
    // daily spaced 3-hour entries simplified
    { dt: 1695600000, main: { temp: 22 }, weather: [{ icon: "01d", description: "clear" }], dt_txt: "2025-09-24 12:00:00" },
    { dt: 1695686400, main: { temp: 20 }, weather: [{ icon: "04d", description: "cloudy" }], dt_txt: "2025-09-25 12:00:00" },
    { dt: 1695772800, main: { temp: 18 }, weather: [{ icon: "10d", description: "rain" }], dt_txt: "2025-09-26 12:00:00" }
  ]
};

async function safeGet(url, params = {}) {
  try {
    const res = await axios.get(url, { params });
    return { ok: true, data: res.data };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
}

/**
 * Get current weather by city name
 * If API key not present or fetch fails, returns mock fallback
 */
export async function getCurrentWeather(city) {
  if (!API_KEY) {
    return { ok: true, data: MOCK_CURRENT, source: "mock", note: "No API key provided" };
  }
  const url = `${BASE}/weather`;
  const r = await safeGet(url, { q: city, units: "metric", appid: API_KEY });
  if (!r.ok) {
    return { ok: false, error: r.error };
  }
  return { ok: true, data: r.data, source: "openweather" };
}

/**
 * 5 day / 3 hour forecast
 */
export async function getForecast(city) {
  if (!API_KEY) {
    return { ok: true, data: MOCK_FORECAST, source: "mock", note: "No API key provided" };
  }
  const url = `${BASE}/forecast`;
  const r = await safeGet(url, { q: city, units: "metric", appid: API_KEY });
  if (!r.ok) {
    return { ok: false, error: r.error };
  }
  return { ok: true, data: r.data, source: "openweather" };
}
