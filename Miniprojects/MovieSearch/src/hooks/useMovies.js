import { useState, useEffect } from 'react'
import omdb from '../api/omdb'

export default function useMovies(query, page = 1) {
  const [movies, setMovies] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) {
      setMovies([])
      setTotalResults(0)
      setError(null)
      return
    }

    let cancelled = false
    async function fetchMovies() {
      setLoading(true)
      setError(null)
      try {
        const res = await omdb.get('/', { params: { s: query, page } })
        if (cancelled) return
        if (res.data.Response === 'True') {
          setMovies(res.data.Search || [])
          setTotalResults(Number(res.data.totalResults) || 0)
        } else {
          setMovies([])
          setTotalResults(0)
          setError(res.data.Error || 'No results')
        }
      } catch (e) {
        if (cancelled) return
        setError('Network error')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchMovies()
    return () => { cancelled = true }
  }, [query, page])

  return { movies, totalResults, loading, error }
}
