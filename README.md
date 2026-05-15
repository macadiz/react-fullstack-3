# React Hooks — Proyecto de inicio

Punto de partida para la clase. El código está intencionalmente incompleto.

## Setup

```bash
# 1. Copiar el archivo de variables de entorno
cp .env.example .env

# 2. Agregar tu API key de TMDB en .env
#    Registro gratuito en: https://www.themoviedb.org/settings/api

# 3. Instalar dependencias
npm install

# 4. Levantar el servidor de desarrollo
npm run dev
```

La app queda disponible en `http://localhost:5173`

## Lo que hay

| Archivo | Qué es |
|---|---|
| `src/App.jsx` | Punto de partida — todo hardcodeado en un solo componente |
| `src/api.js` | Configuración de TMDB lista para usar |
| `src/index.css` | Estilos y variables CSS listos |

## Lo que vamos a construir en clase

1. Extraer `PeliculaCard` como componente independiente con props
2. Agregar `useState` para manejar likes por película
3. Reemplazar el arreglo hardcodeado por datos reales con `useEffect` + TMDB
