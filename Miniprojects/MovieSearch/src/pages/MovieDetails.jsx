import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import omdb from '../api/omdb'
import { useFavorites } from '../contexts/FavoritesContext'

export default function MovieDetails() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()

  useEffect(() => {
    let canceled = false
    async function fetchMovie() {
      setLoading(true)
      setError(null)
      try {
        const res = await omdb.get('/', { params: { i: imdbID, plot: 'full' } })
        if (canceled) return
        if (res.data.Response === 'True') setMovie(res.data)
        else setError(res.data.Error || 'Not found')
      } catch (e) { setError('Network error') }
      finally { if (!canceled) setLoading(false) }
    }
    fetchMovie()
    return () => { canceled = true }
  }, [imdbID])

  if (loading) return <div className="center">Loading...</div>
  if (error) return <div className="center muted">{error}</div>
  if (!movie) return null

  return (
    <div className="card detail-card">
      <div className="detail-grid">
        <div className="detail-poster">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} loading="lazy" />
          ) : <div className="poster poster-placeholder large">No Image</div>}
        </div>

        <div>
          <h2 className="detail-title">{movie.Title} <span className="muted">({movie.Year})</span></h2>
          <div className="muted">{movie.Genre} • {movie.Runtime} • {movie.Language}</div>

          <p className="detail-plot">{movie.Plot}</p>

          <div className="meta-grid">
            <div><strong>Director:</strong> {movie.Director}</div>
            <div><strong>Writer:</strong> {movie.Writer}</div>
            <div><strong>Actors:</strong> {movie.Actors}</div>
            <div><strong>IMDB Rating:</strong> {movie.imdbRating}</div>
          </div>

          <div style={{ marginTop: 16 }}>
            {isFavorite(movie.imdbID) ? (
              <button className="btn" onClick={() => removeFavorite(movie.imdbID)}>Remove Favorite</button>
            ) : (
              <button className="btn btn-primary" onClick={() => addFavorite({
                imdbID: movie.imdbID,
                Title: movie.Title,
                Year: movie.Year,
                Poster: movie.Poster,
                Type: movie.Type || 'movie'
              })}>Add to Favorites</button>
            )}
            <Link to="/" className="btn" style={{ marginLeft: 8 }}>Back</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
