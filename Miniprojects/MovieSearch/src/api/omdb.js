import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY
if (!API_KEY) console.warn('VITE_OMDB_API_KEY not set in .env')

const omdb = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  params: { apikey: API_KEY }
})

export default omdb
