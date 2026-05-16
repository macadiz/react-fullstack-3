import { useState } from "react"

export default function PeliculaCard({ urlImagen, titulo, descripcion, puntaje }) {
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0)

    const handleLike = () => {
        setLikes(likes + 1);
    }

    const handleDislike = () => {
        setDislikes(dislikes + 1);
    }

    return <div className="card">
        <img
            src={urlImagen}
            alt={titulo}
        />
        <div className="card-body">
            <h2>{titulo}</h2>
            <p className="score">⭐ {puntaje}</p>
            <p>{descripcion}</p>
        </div>
        <button onClick={handleLike}>Likes ({likes})</button>
        <button onClick={handleDislike}>Dislikes ({dislikes})</button>
    </div>
}