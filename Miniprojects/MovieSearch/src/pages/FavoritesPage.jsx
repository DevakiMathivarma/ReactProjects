import React from 'react'
import { useFavorites } from '../contexts/FavoritesContext'
import MovieCard from '../components/MovieCard'

export default function FavoritesPage() {
  const { favorites } = useFavorites()

  return (
    <section className="favorites-page">
      <div className="card" style={{ marginBottom: 16 }}>
        <h2>Your favorites</h2>
        <p className="muted">Movies you saved locally (localStorage)</p>
      </div>

      {favorites.length === 0 ? (
        <div className="center muted card">No favorites yet — add some from search.</div>
      ) : (
        <div className="grid-movies">
          {favorites.map(m => <MovieCard key={m.imdbID} movie={m} />)}
        </div>
      )}
    </section>
  )
}
