import { useState } from 'react';
import useInView from '../hooks/useInView';
import contactosService from '../services/contactosService';

function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const [refHero, heroVisible] = useInView({ threshold: 0.1 });
  const [refForm, formVisible] = useInView({ threshold: 0.1 });

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarTelefono = (telefono) => {
    const regex = /^[\d\s+()-]{9,}$/;
    return regex.test(telefono);
  };

  const validar = () => {
    const nuevosErrores = {};

    if (!formData.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (formData.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.email.trim()) {
      nuevosErrores.email = 'El email es requerido';
    } else if (!validarEmail(formData.email)) {
      nuevosErrores.email = 'El email no es válido';
    }

    if (!formData.telefono.trim()) {
      nuevosErrores.telefono = 'El teléfono es requerido';
    } else if (!validarTelefono(formData.telefono)) {
      nuevosErrores.telefono = 'El teléfono debe tener al menos 9 dígitos';
    }

    if (!formData.mensaje.trim()) {
      nuevosErrores.mensaje = 'El mensaje es requerido';
    } else if (formData.mensaje.trim().length < 10) {
      nuevosErrores.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    }

    return nuevosErrores;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errores[name]) {
      setErrores({
        ...errores,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = validar();

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      setEnviado(false);
    } else {
      setEnviando(true);
      try {
        await contactosService.enviar(formData);
        setEnviado(true);
        setFormData({
          nombre: '',
          email: '',
          telefono: '',
          mensaje: ''
        });
        setErrores({});
      } catch (err) {
        setErrores({ mensaje: err.message || 'Error al enviar el mensaje' });
      } finally {
        setEnviando(false);
      }
    }
  };

  return (
    <div className="pagina-contacto pagina-transicion">
      <section ref={refHero} className={`contenido-seccion slide-up ${heroVisible ? 'visible' : ''}`} style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio-2.png')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Contáctanos</h1>
          <p>Estamos aquí para ayudarte a encontrar el colegio ideal</p>
        </div>
      </section>

      <section ref={refForm} className={`info-micole slide-up ${formVisible ? 'visible' : ''}`}>
        <div className="info-text">
          <h3>Envíanos un Mensaje</h3>
          <p>¿Tienes preguntas sobre algún colegio? ¿Necesitas asesoría personalizada? Completa el formulario y nuestro equipo te contactará a la brevedad.</p>
          
          {enviado && (
            <div className="mensaje-exito">
              <i className="fas fa-check-circle"></i>
              ¡Mensaje enviado con éxito! Te contactaremos pronto.
            </div>
          )}

          <form onSubmit={handleSubmit} className="formulario-contacto">
            <div className="campo-formulario">
              <label>Nombre Completo</label>
              <input 
                type="text" 
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Tu nombre" 
                className={errores.nombre ? 'input-error' : ''}
              />
              {errores.nombre && <span className="error-texto">{errores.nombre}</span>}
            </div>

            <div className="campo-formulario">
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com" 
                className={errores.email ? 'input-error' : ''}
              />
              {errores.email && <span className="error-texto">{errores.email}</span>}
            </div>

            <div className="campo-formulario">
              <label>Teléfono</label>
              <input 
                type="tel" 
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="+51 999 999 999" 
                className={errores.telefono ? 'input-error' : ''}
              />
              {errores.telefono && <span className="error-texto">{errores.telefono}</span>}
            </div>

            <div className="campo-formulario">
              <label>Mensaje</label>
              <textarea 
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="¿En qué podemos ayudarte?" 
                className={errores.mensaje ? 'input-error' : ''}
              ></textarea>
              {errores.mensaje && <span className="error-texto">{errores.mensaje}</span>}
            </div>

            <button type="submit" className="read-more-btn" disabled={enviando}>
              {enviando ? 'ENVIANDO...' : 'ENVIAR MENSAJE'}
            </button>
          </form>
        </div>
        <div className="info-image-micole"></div>
      </section>
    </div>
  );
}

export default Contacto;
