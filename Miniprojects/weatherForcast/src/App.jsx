import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import LoadingFallback from "./components/LoadingFallback";
import ErrorBoundary from "./components/ErrorBoundary";

// lazy load Forecast page
const ForecastPage = lazy(() => import("./pages/Forecast"));

export default function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand">WeatherNow</Link>
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <a className="nav-link" href="https://openweathermap.org/" target="_blank" rel="noreferrer">OpenWeather</a>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <ErrorBoundary>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/forecast/:city" element={<ForecastPage />} />
              <Route path="*" element={<div className="center">Page not found</div>} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <footer className="site-footer">
        <div className="container">© WeatherNow • demo app • API: OpenWeatherMap (fallback mock)</div>
      </footer>
    </div>
  );
}
