import { useEffect, useState } from 'react';
import resenasService from '../services/resenasService';
import authService from '../services/authService';
import ResenaTarjeta from './ResenaTarjeta';
import ResenaForm from './ResenaFormulario';
import colegiosService from '../services/colegiosService';

function ColegioModal({
  abierto,
  colegio,
  onClose,
  onActualizar
}) {

    const [resenas, setResenas] = useState([]);
    const [colegioActual, setColegioActual] = useState(colegio);
    const [orden, setOrden] = useState('recientes');
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargandoResenas, setCargandoResenas] = useState(true);
    const [editandoResena, setEditandoResena] = useState(null);
    const [paginaActual, setPaginaActual] = useState(1);
    const RESENAS_POR_PAGINA = 5;

    useEffect(() => {
        if (colegio) {
            setColegioActual(colegio);
        }
    }, [colegio]);

    useEffect(() => {

        if (!colegio) return;
        setPaginaActual(1);
        cargarResenas();
        }, [colegio]);

    async function cargarColegio() {
        try {
            const data = await colegiosService.obtenerPorId(colegio.id);
            setColegioActual(data);
        } catch (error) {
            console.error('Error al cargar datos del colegio:', error);
        }   
    }
    async function cargarResenas() {
        try {
            setCargandoResenas(true);
            const data = await resenasService.obtenerPorColegio(colegio.id);
            setResenas(data);
        } catch(error) {
            console.error(error);
        } finally {
            setCargandoResenas(false);
        }
    }

    async function cargarDatosColegio() {
        try {
            const response = await fetch(`http://localhost:5000/api/colegios/${colegio.id}`);
            const data = await response.json();
            Object.assign(colegio, data);
        } catch (error) {
            console.error('Error al cargar datos del colegio:', error);
        }
    }

    async function crearResena(calificacion, comentario) {
        try {
            await resenasService.crear(colegio.id, calificacion, comentario);
            setMostrarFormulario(false);
            setPaginaActual(1);
            await cargarResenas();
            await cargarColegio();
            await onActualizar?.();
            await cargarDatosColegio();
        } catch(error) {
            alert(error.response?.data?.mensaje || 'Error al crear reseña');
        }
    }

    async function editarResena(id, calificacion, comentario) {
        try {
            await resenasService.actualizar(id, calificacion, comentario);
            setEditandoResena(null);
            setPaginaActual(1);
            await cargarResenas();
            await cargarColegio();
            await onActualizar?.();
            await cargarDatosColegio();
        } catch(error) {
            alert(error.response?.data?.mensaje || 'Error al actualizar reseña');
        }
    }

    async function eliminarResena(id) {
        const confirmar = window.confirm('¿Estás seguro de eliminar esta reseña?');
        if (!confirmar) return;

        try {
            await resenasService.eliminar(id);
            setPaginaActual(1);
            await cargarResenas();
            await cargarColegio();
            await onActualizar?.();
            await cargarDatosColegio();
        } catch(error) {
            alert(error.response?.data?.mensaje || 'Error al eliminar reseña');
        }
    }

    const usuario = authService.obtenerUsuario();

    function normalizeImageUrl(url) {
      if (!url) return '';
      const trimmed = String(url).trim();
      if (/^https?:\/\//i.test(trimmed)) return trimmed;
      let u = trimmed.replace(/^\.\//, '');
      u = u.replace(/^src\//i, '');
      u = u.replace(/^\/+/, '');
      return `/${u}`;
    }

    console.log('Usuario actual:', usuario);
    console.log('Reseñas del colegio:', resenas);

    const yaReseno = usuario && resenas.some(
        r => r.usuario_id === usuario.id
    );

  if (!abierto || !colegio) {
    return null;
  }

  const resenasOrdenadas = [...resenas];
  switch (orden){

    case 'mayor':
        resenasOrdenadas.sort((a, b) => b.calificacion - a.calificacion);
        break;
    case 'menor':
        resenasOrdenadas.sort((a, b) => a.calificacion - b.calificacion);
        break;
    case 'antiguas':
        resenasOrdenadas.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        break;
  }

  const indiceInicial = (paginaActual - 1) * RESENAS_POR_PAGINA;
  const indiceFinal = indiceInicial + RESENAS_POR_PAGINA;
  const resenasPaginadas = resenasOrdenadas.slice(indiceInicial, indiceFinal);
  const totalPaginas = Math.ceil(resenas.length / RESENAS_POR_PAGINA);

  if (!colegioActual) {
    return null;
  }

  return (
    <div
      className="colegio-modal-overlay"
      onClick={onClose}
    >
      <div
        className="colegio-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="colegio-modal-close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="colegio-modal-left">

          <img
            src={normalizeImageUrl(colegioActual.imagen_url) || '/img/colegio-1.png'}
            alt={colegioActual.nombre}
            onError={(e) => { e.target.onerror = null; e.target.src = '/img/colegio-1.png'; }}
          />

          <h2>{colegioActual.nombre}</h2>

          <p>
            <strong>Ubicación:</strong>
            {' '}
            {colegioActual.ubicacion}
          </p>

          <p>
            <strong>Niveles:</strong>
            {' '}
            {colegioActual.niveles.join(', ')}
          </p>

          <p>
            <strong>Mensualidad:</strong>
            {' '}
            S/ {colegioActual.mensualidad_aprox}
          </p>

          <p>
            <strong>Calificación:</strong>
            {' '}
            {colegioActual.calificacion_promedio}/5
            {' '}
            ({colegioActual.cantidad_resenas || 0} reseñas)
          </p>

          {!yaReseno && usuario && (
            <button className="btn-agregar-resena" onClick={() => setMostrarFormulario(true)}>
              Agregar reseña
            </button>
          )}

        </div>

        <div className="colegio-modal-right">

          <div className="modal-header-resenas">

            <h3>Reseñas</h3>

            <select value={orden} onChange={(e) => setOrden(e.target.value)}>
              <option value="recientes">Más recientes</option>
              <option value="antiguas">Más antiguas</option>
              <option value="mayor">Mayor calificación</option>
              <option value="menor">Menor calificación</option>
            </select>

          </div>

          <div className="resenas-container">

            {mostrarFormulario && (
              <ResenaForm
                onGuardar={crearResena}
                onCancelar={() => setMostrarFormulario(false)}
              />
            )}

            {editandoResena && (
              <ResenaForm
                inicialCalificacion={editandoResena.calificacion}
                inicialComentario={editandoResena.comentario}
                onGuardar={(calificacion, comentario) => editarResena(editandoResena.id, calificacion, comentario)}
                onCancelar={() => setEditandoResena(null)}
              />
            )}

            {cargandoResenas ? (
              <p>Cargando reseñas...</p>
            ) : resenas.length === 0 ? (
              <p>Aún no hay reseñas para este colegio.</p>
            ) : (
                resenasPaginadas.map(resena => (
                    <ResenaTarjeta
                        key={resena.id}
                        resena={resena}
                        onEditar={setEditandoResena}
                        onEliminar={eliminarResena}
                        onResponder={() => {}}
                    />
                ))
            )}

          </div>

          <div className="paginacion-resenas">
            <button
                disabled={paginaActual === 1}
                onClick={() => setPaginaActual(paginaActual - 1)}
            >
                ←
            </button>
            <span>Página {paginaActual} de {totalPaginas}</span>
            <button
                disabled={paginaActual === totalPaginas}
                onClick={() => setPaginaActual(paginaActual + 1)}
            >
                →
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ColegioModal;