import { useState } from 'react';

function RespuestaFormulario({
  onGuardar,
  onCancelar,
  inicialComentario = ''
}) {

  const [comentario, setComentario] =
    useState(inicialComentario);

  function handleSubmit(e) {

    e.preventDefault();

    if (!comentario.trim()) {
      return;
    }

    onGuardar(comentario);
  }

  return (
    <form
      className="respuesta-formulario"
      onSubmit={handleSubmit}
    >

      <textarea
        value={comentario}
        onChange={(e) =>
          setComentario(e.target.value)
        }
        placeholder="Escribe una respuesta..."
      />

      <div className="respuesta-form-actions">

        <button
          type="button"
          onClick={onCancelar}
        >
          Cancelar
        </button>

        <button type="submit">
          Publicar
        </button>

      </div>

    </form>
  );
}

export default RespuestaFormulario;