import React, { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext'

function useLazyImage(src) {
  const ref = useRef()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setVisible(true)
            io.disconnect()
          }
        })
      }, { threshold: 0.1 })
      io.observe(el)
      return () => io.disconnect()
    } else {
      setVisible(true)
    }
  }, [src])
  return [ref, visible]
}

export default function MovieCard({ movie }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const [ref, visible] = useLazyImage(movie.Poster === 'N/A' ? '' : movie.Poster)

  return (
    <article className="movie-card">
      <div className="poster-wrap" ref={ref}>
        {visible ? (
          movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} loading="lazy" className="poster" />
          ) : (
            <div className="poster poster-placeholder">No Image</div>
          )
        ) : (
          <div className="poster poster-placeholder poster-blur" />
        )}
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <div className="movie-sub">{movie.Year} • {movie.Type}</div>
        <div className="movie-actions">
          <Link to={`/movie/${movie.imdbID}`} className="btn small">Details</Link>
          {isFavorite(movie.imdbID) ? (
            <button className="btn small outline" onClick={() => removeFavorite(movie.imdbID)}>Remove</button>
          ) : (
            <button className="btn small" onClick={() => addFavorite(movie)}>Favorite</button>
          )}
        </div>
      </div>
    </article>
  )
}
