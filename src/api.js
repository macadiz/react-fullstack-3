// ─── TMDB API ─────────────────────────────────────────────────────────────────
// Configuración lista para usar. Solo necesitas agregar tu API key en .env
// Registro gratuito en: https://www.themoviedb.org/settings/api

const API_KEY  = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMG_BASE = 'https://image.tmdb.org/t/p/w500'

// Endpoints disponibles
export const ENDPOINTS = {
  popular:    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES`,
  topRated:   `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=es-ES`,
  nowPlaying: `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=es-ES`,
}

// Construye la URL completa del póster de una película
// poster_path viene directamente de la respuesta de TMDB (ej: "/abc123.jpg")
export function posterUrl(path) {
  if (!path) return 'https://placehold.co/500x750/1e293b/94a3b8?text=Sin+poster'
  return `${IMG_BASE}${path}`
}
