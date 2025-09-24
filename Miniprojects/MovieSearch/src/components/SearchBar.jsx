import React from 'react'

export default function SearchBar({ value, onChange, placeholder = 'Search movies by title...' }) {
  return (
    <div className="searchbar">
      <input
        aria-label="Search movies"
        className="search-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}
