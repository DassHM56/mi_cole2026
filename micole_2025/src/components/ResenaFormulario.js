import { useState } from 'react';

function ResenaForm({
  onGuardar,
  onCancelar,
  inicialComentario = '',
  inicialCalificacion = 5
}) {

  const [comentario, setComentario] =
    useState(inicialComentario);

  const [calificacion, setCalificacion] =
    useState(inicialCalificacion);

  return (

    <div className="review-form">

      <button
        className="review-form-close"
        onClick={onCancelar}
      >
        ×
      </button>

      <div className="stars-selector">

        {[1,2,3,4,5].map(star => (
          <span
            key={star}
            onClick={() => setCalificacion(star)}
            style={{
              cursor:'pointer',
              fontSize:'1.5rem'
            }}
          >
            {star <= calificacion
              ? '⭐'
              : '☆'}
          </span>
        ))}

      </div>

      <textarea
        placeholder="Escribe tu experiencia..."
        value={comentario}
        onChange={(e)=>
          setComentario(e.target.value)
        }
      />

      <button
        onClick={() =>
          onGuardar(
            calificacion,
            comentario
          )
        }
      >
        Publicar reseña
      </button>

    </div>

  );
}

export default ResenaForm;