// src/pages/Forecast.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getForecast, getCurrentWeather } from "../api/weatherApi";
import LoadingFallback from "../components/LoadingFallback";
import WeatherCard from "../components/WeatherCard";

/**
 * Group forecast entries by date (YYYY-MM-DD) and pick a representative for each day
 */
function groupForecastByDay(list = []) {
  const map = {};
  for (const item of list) {
    const date = item.dt_txt ? item.dt_txt.split(" ")[0] : new Date(item.dt * 1000).toISOString().slice(0, 10);
    if (!map[date]) map[date] = [];
    map[date].push(item);
  }
  // Convert to array of { date, items, avgTemp, icon, desc }
  return Object.keys(map)
    .sort()
    .map((date) => {
      const items = map[date];
      const avgTemp = items.reduce((s, it) => s + (it.main?.temp || 0), 0) / items.length;
      const first = items[Math.floor(items.length / 2)];
      return { date, items, avgTemp: Number(avgTemp.toFixed(1)), icon: first?.weather?.[0]?.icon, desc: first?.weather?.[0]?.description };
    });
}

export default function Forecast() {
  const { city } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    (async () => {
      const f = await getForecast(city);
      if (!mounted) return;
      if (!f.ok) {
        setError(f.error || "Failed to load forecast");
        setLoading(false);
        return;
      }
      setForecast(f.data);

      // also load current weather for the city header (best-effort)
      const c = await getCurrentWeather(city);
      if (mounted && c.ok) setCurrent(c.data);
      setLoading(false);
    })();

    return () => (mounted = false);
  }, [city]);

  const days = useMemo(() => groupForecastByDay(forecast?.list || []), [forecast]);

  if (loading) return <LoadingFallback />;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div>
      <div className="forecast-header">
        <Link to="/" className="back">← Search</Link>
        <h2>{city}{current ? ` — ${current.sys?.country || ""}` : ""}</h2>
        <p className="muted">Five-day snapshot</p>
      </div>

      {current && <div style={{ marginTop: 12 }}><WeatherCard weather={current} small /></div>}

      <div className="forecast-grid">
        {days.length === 0 ? (
          <div className="muted">No forecast data available.</div>
        ) : (
          days.map((d) => (
            <article key={d.date} className="forecast-day card">
              <div className="date">{d.date}</div>
              <div className="icon">
                <img src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`} alt={d.desc || ""} />
              </div>
              <div className="temp">{d.avgTemp}°C</div>
              <div className="desc muted">{d.desc}</div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
