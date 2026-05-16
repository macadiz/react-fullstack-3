// ─────────────────────────────────────────────────────────────────────────────
// PUNTO DE PARTIDA — clase React Hooks
//
// Todo lo que ves aquí es el problema que vamos a resolver juntos:
//   - Los datos están hardcodeados directamente en el JSX
//   - Todo vive en un solo componente
//   - No hay estado, no hay efectos, no hay conexión a la API
//
// A lo largo de la clase vamos a:
//   1. Extraer PeliculaCard como componente con props
//   2. Agregar estado local con useState (likes por película)
//   3. Reemplazar el arreglo hardcodeado por datos reales con useEffect + TMDB
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react"
import PeliculaCard from "./components/PeliculaCard"
import { ENDPOINTS, posterUrl } from "./api";

function App() {
  const [peliculas, setPeliculas] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCargando(true);
    setTimeout(() => fetch(ENDPOINTS.topRated).then((response) => {
      response.json().then((data) => {
        setPeliculas(data.results);
        
      }).catch((error) => {
        setError(error);
      }).finally(() => {
        setCargando(false)
      })
    }).catch((error) => {
        setError(error);
      }).finally(() => {
        setCargando(false)
      }), 2000);
  }, [])

  if (cargando) {
    return <p>Cargando...</p>
  }

  if (error) {
    return <h1>{error}</h1>
  }

  return (
    <div>
      <header className="header">
        <div>
          <h1><span>React</span> Hooks Demo</h1>
          <p>useState · useEffect · APIs reales</p>
        </div>
      </header>

      <div className="page">
        <div className="grid">
          {
            peliculas.map((pelicula) => {
              return <PeliculaCard 
                        key={pelicula.id}
                        urlImagen={posterUrl(pelicula.poster_path)}
                        titulo={pelicula.title}
                        descripcion={pelicula.overview}
                        puntaje={pelicula.vote_average} />
            })
          }
        </div>
      </div>
    </div>
  )
}

export default App
