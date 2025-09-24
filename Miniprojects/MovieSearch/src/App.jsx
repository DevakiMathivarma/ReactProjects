import React, { Suspense, lazy } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import SearchPage from './pages/SearchPage'
import FavoritesPage from './pages/FavoritesPage'
import './styles.css'

const MovieDetails = lazy(() => import('./pages/MovieDetails'))

export default function App() {
  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand"><Link to="/">MovieFinder</Link></div>
        <nav className="navlinks">
          <Link to="/" className="navbtn">Search</Link>
          <Link to="/favorites" className="navbtn">Favorites</Link>
        </nav>
      </header>

      <main className="main-container">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route
            path="/movie/:imdbID"
            element={
              <Suspense fallback={<div className="center">Loading movie...</div>}>
                <MovieDetails />
              </Suspense>
            }
          />
          <Route path="*" element={<div className="center">Page not found</div>} />
        </Routes>
      </main>

      <footer className="footer">Made with ❤ — Movie Search App</footer>
    </div>
  )
}
