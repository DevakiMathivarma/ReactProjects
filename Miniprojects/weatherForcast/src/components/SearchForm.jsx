// src/components/SearchForm.jsx
import React, { useState } from "react";

export default function SearchForm({ onSearch, onGoForecast }) {
  const [city, setCity] = useState("");
  const [err, setErr] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setErr(null);
    const val = city.trim();
    if (!val) return setErr("Please enter a city name");
    onSearch(val);
  }

  return (
    <form onSubmit={handleSubmit} className="search-form" aria-label="search weather">
      <div className="search-row">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g., London)"
          aria-label="City"
        />
        <button type="submit" className="btn primary">Search</button>
        <button type="button" className="btn ghost" onClick={() => onGoForecast(city || "London")}>5-day</button>
      </div>
      {err && <div className="form-error" role="alert">{err}</div>}
    </form>
  );
}
