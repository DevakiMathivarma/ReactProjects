import React, { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem('movie_favs')
    if (raw) {
      try { setFavorites(JSON.parse(raw)) } catch { setFavorites([]) }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('movie_favs', JSON.stringify(favorites))
  }, [favorites])

  function addFavorite(movie) {
    setFavorites(prev => {
      if (prev.find(m => m.imdbID === movie.imdbID)) return prev
      return [movie, ...prev]
    })
  }

  function removeFavorite(imdbID) {
    setFavorites(prev => prev.filter(m => m.imdbID !== imdbID))
  }

  function isFavorite(imdbID) {
    return favorites.some(m => m.imdbID === imdbID)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
