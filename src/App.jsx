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

function App() {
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

          <div className="card">
            <img
              src="https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg"
              alt="Inception"
            />
            <div className="card-body">
              <h2>Inception</h2>
              <p className="score">⭐ 8.4</p>
              <p>Un ladrón que roba secretos corporativos mediante tecnología de sueños comparte el trabajo inverso de plantar una idea en la mente de un CEO.</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
              alt="Interstellar"
            />
            <div className="card-body">
              <h2>Interstellar</h2>
              <p className="score">⭐ 8.4</p>
              <p>Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de garantizar la supervivencia de la humanidad.</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLLeHjTAVxXb.jpg"
              alt="The Godfather"
            />
            <div className="card-body">
              <h2>The Godfather</h2>
              <p className="score">⭐ 8.7</p>
              <p>El envejecido patriarca de una dinastía del crimen organizado transfiere el control de su clandestino imperio a su reticente hijo.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
