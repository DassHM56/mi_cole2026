import authService from '../services/authService';

function formatearTiempo(fecha) {

  const ahora = new Date();
  const creada = new Date(fecha);

  const diferencia =
    Math.floor((ahora - creada) / 1000);

  if (diferencia < 60)
    return 'Hace unos segundos';

  if (diferencia < 3600)
    return `Hace ${Math.floor(diferencia / 60)} min`;

  if (diferencia < 86400)
    return `Hace ${Math.floor(diferencia / 3600)} h`;

  if (diferencia < 2592000)
    return `Hace ${Math.floor(diferencia / 86400)} días`;

  return creada.toLocaleDateString();
}

function RespuestaTarjeta({
  respuesta,
  onEditar,
  onEliminar
}) {

  const usuario =
    authService.obtenerUsuario();

  const esMia =
    usuario &&
    usuario.id === respuesta.usuario_id;

  return (
    <div className="respuesta-card">

      <div className="respuesta-header">

        <strong>
          {respuesta.usuario_nombre}
        </strong>

        <span>
          {formatearTiempo(
            respuesta.created_at
          )}

          {respuesta.updated_at &&
            respuesta.updated_at !==
            respuesta.created_at && (
              <> • Editada</>
            )}

        </span>

      </div>

      <div className="respuesta-body">
        {respuesta.comentario}
      </div>

      {esMia && (

        <div className="respuesta-actions">

          <button
            onClick={() =>
              onEditar(respuesta)
            }
          >
            Editar
          </button>

          <button
            onClick={() =>
              onEliminar(respuesta)
            }
          >
            Eliminar
          </button>

        </div>

      )}

    </div>
  );
}

export default RespuestaTarjeta;