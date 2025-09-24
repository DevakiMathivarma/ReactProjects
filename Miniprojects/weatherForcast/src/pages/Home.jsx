// src/pages/Home.jsx
import React, { useState } from "react";
import SearchForm from "../components/SearchForm";
import LoadingFallback from "../components/LoadingFallback";
import { getCurrentWeather } from "../api/weatherApi";
import WeatherCard from "../components/WeatherCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  async function handleSearch(city) {
    setError(null);
    setWeather(null);
    setLoading(true);
    const r = await getCurrentWeather(city);
    setLoading(false);
    if (!r.ok) {
      setError(r.error || "Failed to fetch weather");
      return;
    }
    setWeather(r.data);
  }

  return (
    <div>
      <SearchForm onSearch={handleSearch} onGoForecast={(city) => navigate(`/forecast/${encodeURIComponent(city)}`)} />
      {loading && <LoadingFallback />}
      {error && <div className="error">Error: {error}</div>}
      {weather && (
        <div style={{ marginTop: 18 }}>
          <WeatherCard weather={weather} />
          <div style={{ marginTop: 12 }}>
            <button className="btn primary" onClick={() => navigate(`/forecast/${encodeURIComponent(weather.name)}`)}>View 5-day forecast</button>
          </div>
        </div>
      )}
    </div>
  );
}
