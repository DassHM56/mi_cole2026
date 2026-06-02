function Contacto() {
  return (
    <div className="pagina-contacto">
      <section className="contenido-seccion" style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio-2.png')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Contáctanos</h1>
          <p>Estamos aquí para ayudarte a encontrar el colegio ideal</p>
        </div>
      </section>

      <section className="info-micole">
        <div className="info-text">
          <h3>Envíanos un Mensaje</h3>
          <p>¿Tienes preguntas sobre algún colegio? ¿Necesitas asesoría personalizada? Completa el formulario y nuestro equipo te contactará a la brevedad.</p>
          
          <form style={{marginTop: '30px'}}>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600'}}>Nombre Completo</label>
              <input type="text" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1em'}} placeholder="Tu nombre" />
            </div>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600'}}>Email</label>
              <input type="email" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1em'}} placeholder="tu@email.com" />
            </div>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600'}}>Teléfono</label>
              <input type="tel" style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1em'}} placeholder="+51 999 999 999" />
            </div>
            <div style={{marginBottom: '20px'}}>
              <label style={{display: 'block', marginBottom: '8px', fontWeight: '600'}}>Mensaje</label>
              <textarea style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1em', minHeight: '120px', resize: 'vertical'}} placeholder="¿En qué podemos ayudarte?"></textarea>
            </div>
            <button type="submit" className="read-more-btn">ENVIAR MENSAJE</button>
          </form>
        </div>
        <div className="info-image-micole"></div>
      </section>
    </div>
  );
}

export default Contacto;
