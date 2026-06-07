import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import './Auth.css';

function Auth() {
  const [esLogin, setEsLogin] = useState(true);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (authService.estaAutenticado()) {
      navigate('/home', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.vx = Math.random() * 2 - 1;
        this.vy = Math.random() * 2 - 1;
        this.alpha = 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.015;
      }

      draw() {
        ctx.fillStyle = `rgba(100, 150, 255, ${this.alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      for (let i = 0; i < 4; i++) {
        particlesArray.push(new Particle(mouseX, mouseY));
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesArray = particlesArray.filter(p => p.alpha > 0);
      
      particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (esLogin) {
        await authService.login(formData.email, formData.password);
      } else {
        await authService.registro(formData.nombre, formData.email, formData.telefono, formData.password);
      }
      navigate('/home');
    } catch (err) {
      setError(err.message || 'Error en la autenticación');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setEsLogin(!esLogin);
    setFormData({ nombre: '', email: '', telefono: '', password: '' });
    setError('');
  };

  return (
    <div className="auth-container">
      <canvas ref={canvasRef} className="auth-canvas" />
      
      <div className="auth-card">
        <div className="auth-header">
          <h1>{esLogin ? 'Bienvenido' : 'Crear Cuenta'}</h1>
          <p>{esLogin ? 'Inicia sesión para continuar' : 'Regístrate para comenzar'}</p>
        </div>

        {error && (
          <div className="auth-error">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          {!esLogin && (
            <div className="auth-input-group">
              <label>Nombre Completo</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Tu nombre"
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
            />
          </div>

          {!esLogin && (
            <div className="auth-input-group">
              <label>Teléfono</label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="+51 999 999 999"
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label>Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Procesando...' : (esLogin ? 'Iniciar Sesión' : 'Registrarse')}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {esLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            <button onClick={toggleMode} className="auth-toggle-btn">
              {esLogin ? ' Regístrate aquí' : ' Inicia sesión'}
            </button>
          </p>
        </div>

        <div className="auth-divider">
          <span>o</span>
        </div>

        <Link to="/colegios" className="auth-guest">
          <i className="fas fa-eye"></i>
          Continuar como Visitante
        </Link>
      </div>
    </div>
  );
}

export default Auth;
