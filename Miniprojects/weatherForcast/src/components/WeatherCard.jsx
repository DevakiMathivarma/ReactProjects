// src/components/WeatherCard.jsx
import React from "react";

/**
 * Presentational component for current weather
 * - memoized with React.memo to avoid re-renders when props unchanged
 */
function WeatherCardComponent({ weather, small }) {
  if (!weather) return null;
  // normalize (OpenWeatherMap / mock shapes)
  const name = weather.name || weather.city?.name || "Unknown";
  const country = weather.sys?.country || weather.city?.country || "";
  const temp = (weather.main?.temp ?? (weather.main?.temp_min ?? 0)).toFixed ? Number(weather.main.temp).toFixed(1) : weather.main?.temp;
  const desc = weather.weather?.[0]?.description || "";
  const icon = weather.weather?.[0]?.icon || (weather.list && weather.list[0]?.weather?.[0]?.icon) || "01d";

  return (
    <div className={`weather-card ${small ? "small" : ""}`}>
      <div className="wc-left">
        <div className="wc-city">{name} {country && <span className="muted">• {country}</span>}</div>
        <div className="wc-temp">{temp}°C</div>
        <div className="wc-desc muted">{desc}</div>
      </div>
      <div className="wc-right">
        <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt={desc} />
      </div>
    </div>
  );
}

export default React.memo(WeatherCardComponent);
