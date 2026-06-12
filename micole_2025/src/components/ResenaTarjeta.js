import authService from '../services/authService';
import { useState } from 'react';
import respuestasService from '../services/respuestasService';
import RespuestaFormulario from './RespuestaFormulario';
import RespuestaTarjeta from './RespuestaTarjeta';

function formatearTiempo(fecha) {
  const ahora = new Date();
  const creada = new Date(fecha);

  const diferencia = Math.floor((ahora - creada) / 1000);

  if (diferencia < 60) return 'Hace unos segundos';

  if (diferencia < 3600)
    return `Hace ${Math.floor(diferencia / 60)} min`;

  if (diferencia < 86400)
    return `Hace ${Math.floor(diferencia / 3600)} h`;

  if (diferencia < 2592000)
    return `Hace ${Math.floor(diferencia / 86400)} días`;

  return creada.toLocaleDateString();
}

function ResenaTarjeta({
  resena,
  onEditar,
  onEliminar,
  onResponder
}) {
  const usuario = authService.obtenerUsuario();

  const [mostrarRespuestas, setMostrarRespuestas] = useState(false);
  const [respuestas, setRespuestas] = useState([]);
  const [respondiendo, setRespondiendo] = useState(false);
  const [editandoRespuesta, setEditandoRespuesta] = useState(null);

  async function cargarRespuestas() {
    try {
      const data = await respuestasService.obtenerPorResena(resena.id);
      setRespuestas(data);
    } catch (error) {
      console.error('Error al cargar respuestas:', error);
    }
  }

  async function toggleRespuestas() {
    if (!mostrarRespuestas) {
      await cargarRespuestas();
    }
    setMostrarRespuestas(!mostrarRespuestas);
  }

    async function crearRespuesta(comentario) {
        try {
            await respuestasService.crear(
                resena.id,
                comentario
            );
            setRespuestas(prev => [...prev, {
                id: Date.now(),
                comentario,
                usuario_id: usuario.id,
                usuario_nombre: usuario.nombre,
                created_at: new Date(),
                updated_at: new Date()
            }]);

            await cargarRespuestas();
            setMostrarRespuestas(true);
            setRespondiendo(false);
        } catch (error) {
            console.error('Error al crear respuesta:', error);
        }
    }   

    async function editarRespuesta(id, comentario) {
      try {
        await respuestasService.actualizar(id, comentario);
        await cargarRespuestas();
        setEditandoRespuesta(null);
      } catch (error) {
        console.error('Error al editar respuesta:', error);
      }
    }

    async function eliminarRespuesta(id) {
        const confirmar = window.confirm('¿Estás seguro de que quieres eliminar esta respuesta?');
        if (!confirmar) return;
        try {
          await respuestasService.eliminar(id);
          await cargarRespuestas();
        } catch (error) {
          console.error('Error al eliminar respuesta:', error);
        }
    }

  const esMia =
    usuario &&
    usuario.id === resena.usuario_id;

    console.log("RESENA:", resena);
    console.log("ES MIA:", esMia);

  return (
    <div className="review-card">

      <div className="review-header">

        <div>

          <strong>
            {resena.usuario_nombre}
          </strong>

          <div className="review-stars">
            {'⭐'.repeat(resena.calificacion)}
          </div>

        </div>

        <div className="review-time">

          {formatearTiempo(resena.created_at)}

          {resena.updated_at && 
           resena.updated_at !== resena.created_at && (
            <span> • Editada</span>
          )}

        </div>

      </div>

      <div className="review-body">
        {resena.comentario}
      </div>

      <div className="review-actions">

        {respondiendo && (

          <RespuestaFormulario
            onGuardar={crearRespuesta}
            onCancelar={() => setRespondiendo(false)}
          />
        )}

        {editandoRespuesta && (
            <RespuestaFormulario
              inicialComentario={editandoRespuesta.comentario}
              onGuardar={(comentario) =>
                editarRespuesta(editandoRespuesta.id, comentario)
              }
                onCancelar={() => setEditandoRespuesta(null)}
            />
        )}

        {mostrarRespuestas && (
          <div className="respuestas-container">
            {respuestas.length === 0 ? (
              <p>No hay respuestas aún.</p>
            ) : (
              respuestas.map((respuesta) => (
                <RespuestaTarjeta
                  key={respuesta.id}
                  respuesta={respuesta}
                  onEditar={setEditandoRespuesta}
                  onEliminar={eliminarRespuesta}
                />
              ))
            )}
          </div>
        )}

        <button
          onClick={() => setRespondiendo(!respondiendo)}
        >
          Responder
        </button>

        <button
            onClick={() => toggleRespuestas()}
        >
          {mostrarRespuestas ? `Ocultar respuestas (${respuestas.length})` : `Ver respuestas (${respuestas.length})`}
        </button>

        {esMia && (
          <>
            <button
              onClick={() => onEditar(resena)}
            >
              Editar
            </button>

            <button
              onClick={() => onEliminar(resena.id)}
            >
              Eliminar
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default ResenaTarjeta;