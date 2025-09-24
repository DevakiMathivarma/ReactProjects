import React, { useState } from 'react'
import useDebounce from '../hooks/useDebounce'
import useMovies from '../hooks/useMovies'
import SearchBar from '../components/SearchBar'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const debounced = useDebounce(query, 450)
  const { movies, totalResults, loading, error } = useMovies(debounced, page)

  // reset page when query changes
  React.useEffect(() => { setPage(1) }, [debounced])

  return (
    <section className="search-page">
      <div className="hero card">
        <h1 className="hero-title">Find movies, series & more</h1>
        <p className="hero-sub">Type a movie name and press enter — results from OMDb API</p>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <div className="results">
        {loading && <div className="center">Loading...</div>}
        {error && <div className="center muted">{error}</div>}
        {!loading && !error && movies.length === 0 && debounced && <div className="center muted">No movies found</div>}

        <div className="grid-movies">
          {movies.map(m => <MovieCard key={m.imdbID} movie={m} />)}
        </div>

        <Pagination
          current={page}
          totalResults={totalResults}
          onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        />
      </div>
    </section>
  )
}
