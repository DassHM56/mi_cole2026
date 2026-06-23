import { useState } from 'react';
import { Link } from 'react-router-dom';
import useColegios from '../hooks/useColegios';
import ColegioModal from '../components/ColegioModal';
import colegiosService from '../services/colegiosService';

function normalizarColegio(c) {
  return {
    id: c.id,
    nombre: c.nombre || '',
    ubicacion: c.ubicacion || '',
    distrito: c.distrito || '',
    mensualidad_aprox: Number(c.mensualidad_aprox) || 0,
    calificacion_promedio: Number(c.calificacion_promedio) || 0,
    cantidad_resenas: Number(c.cantidad_resenas) || 0,
    descripcion: c.descripcion || '',
    imagen_url: normalizeImageUrl(c.imagen_url || ''),
    niveles: Array.isArray(c.niveles) ? c.niveles : [],
  };
}

function normalizeImageUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  // Convert patterns like './img/x', 'src/img/x', 'img/x' to '/img/x'
  let u = trimmed.replace(/^\.\//, '');
  u = u.replace(/^src\//i, '');
  u = u.replace(/^\/+/, '');
  const result = `/${u}`;
  console.log('[normalizeImageUrl]', { input: url, output: result });
  return result;
}

function Colegios() {
  const [busqueda, setBusqueda] = useState('');
  const [distritoSeleccionado, setDistritoSeleccionado] = useState('');
  const [nivelSeleccionado, setNivelSeleccionado] = useState('');
  const [precioMaximo, setPrecioMaximo] = useState('');
  const [calificacionMinima, setCalificacionMinima] = useState('');

  const { colegios, loading, error, actualizarFiltros } = useColegios();

  const colegiosNormalizados = colegios.map(normalizarColegio);
  const distritos = [...new Set(colegiosNormalizados.map(c => c.distrito).filter(Boolean))];

  const [colegioSeleccionado, setColegioSeleccionado] = useState(null);
  const [modalAbierta, setModalAbierta] = useState(false);

  const [refreshModal, setRefreshModal] = useState(0);

  function recargarModal() {
    setRefreshModal(prev => prev + 1);
  }

  function aplicarFiltros(cambios) {
    const filtrosActualizados = {
      busqueda,
      distrito: distritoSeleccionado,
      nivel: nivelSeleccionado,
      precioMax: precioMaximo,
      calificacionMin: calificacionMinima,
      ...cambios,
    };
    console.log('📊 Filtros aplicados:', filtrosActualizados);
    actualizarFiltros(filtrosActualizados);
  }

  async function abrirModal(colegio) {
    try {
      const detalle = await colegiosService.obtenerPorId(colegio.id);
      setColegioSeleccionado(detalle);
      setModalAbierta(true);
    } catch (error) {
      console.error('Error al cargar detalle del colegio:', error);
    }
  }

  function cerrarModal() {
    setModalAbierta(false);
    setColegioSeleccionado(null);
  }

  return (
    <div className="pagina-colegios pagina-transicion">
      <section className="contenido-seccion" style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio1.jpg')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Los Mejores Colegios del Perú</h1>
          <p>Encuentra la institución educativa ideal para tus hijos</p>
        </div>
      </section>

      <section className="seccion-academias">
        <h2>Colegios Destacados</h2>
        
        <div className="filtros-colegios">
          <div className="filtro-busqueda">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Buscar por nombre del colegio..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                aplicarFiltros({ busqueda: e.target.value });
              }}
            />
          </div>
          <div className="filtro-distrito">
            <i className="fas fa-map-marker-alt"></i>
            <select
              value={distritoSeleccionado}
              onChange={(e) => {
                setDistritoSeleccionado(e.target.value);
                aplicarFiltros({ distrito: e.target.value });
              }}
            >
              <option value="">Todos los distritos</option>
              {distritos.map((distrito, index) => (
                <option key={index} value={distrito}>
                  {distrito}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <p className="sin-resultados">Cargando colegios...</p>
        ) : error ? (
          <p className="sin-resultados">Error al cargar colegios: {error}</p>
        ) : colegiosNormalizados.length === 0 ? (
          <p className="sin-resultados">No se encontraron colegios con los filtros seleccionados.</p>
        ) : (
          <div className="tarjetas-1">
            {colegiosNormalizados.map((colegio) => (
              <div 
                key={colegio.id} 
                onClick={async () => {
                  await abrirModal(colegio);
                }}
                className="tarjeta-2"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <img 
                  src={colegio.imagen_url || '/img/colegio-1.png'}
                  alt={colegio.nombre}
                  onError={(e) => { e.target.onerror = null; e.target.src = '/img/colegio-1.png'; }}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
                <h3>{colegio.nombre}</h3>
                <p style={{padding: '0 20px', fontSize: '0.9em', color: '#666', margin: '0'}}>
                  <i className="fas fa-map-marker-alt" style={{marginRight: '5px', color: '#F39C12'}}></i>
                  {colegio.ubicacion}
                </p>
                <p style={{padding: '10px 20px 5px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Niveles:</strong> {colegio.niveles.join(', ')}
                </p>
                <p style={{padding: '5px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Mensualidad:</strong> S/ {colegio.mensualidad_aprox}
                </p>
                <p style={{padding: '5px 20px 20px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Calificación:</strong> {'⭐'.repeat(Math.floor(colegio.calificacion_promedio))} {colegio.calificacion_promedio}/5
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <ColegioModal
      abierto={modalAbierta}
      colegio={colegioSeleccionado}
      onClose={cerrarModal}
      onActualizar={recargarModal}
      refreshKey={refreshModal}
      />

    </div>
  );
}

export default Colegios;
