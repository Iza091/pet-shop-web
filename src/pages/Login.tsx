import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PetShopLogo from '../assets/Pet-ShopDark.png';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{
      background: '#1a1a2e',
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            {/* Tarjeta principal */}
            <div className="card shadow-lg border-0 rounded-4 overflow-hidden" style={{
              background: '#16213e',
              backdropFilter: 'blur(10px)'
            }}>
              <div className="card-body p-5">
                {/* Logo */}
                <div className="text-center mb-4">
                  <img 
                    src={PetShopLogo} 
                    alt="Pet Shop" 
                    style={{ height: '80px' }} 
                    className="mb-3"
                  />
                  <h2 className="fw-bold" style={{ color: '#e0e0e0' }}>
                    {isRegister ? 'Crear cuenta' : 'Bienvenido'}
                  </h2>
                  <p className="text-secondary">
                    {isRegister 
                      ? 'Regístrate para empezar a comprar' 
                      : 'Inicia sesión en tu cuenta'}
                  </p>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit}>
                  {isRegister && (
                    <div className="mb-3">
                      <label className="form-label text-light">Nombre completo</label>
                      <input
                        type="text"
                        className="form-control form-control-lg bg-dark text-light border-secondary"
                        style={{ background: '#0f3460', border: '1px solid #1a1a2e' }}
                        placeholder="Tu nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label text-light">Correo electrónico</label>
                    <input
                      type="email"
                      className="form-control form-control-lg bg-dark text-light border-secondary"
                      style={{ background: '#0f3460', border: '1px solid #1a1a2e' }}
                      placeholder="tu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-light">Contraseña</label>
                    <input
                      type="password"
                      className="form-control form-control-lg bg-dark text-light border-secondary"
                      style={{ background: '#0f3460', border: '1px solid #1a1a2e' }}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 mb-3 rounded-pill fw-semibold"
                    disabled={loading}
                    style={{
                      background: 'linear-gradient(135deg, #4CAF50 0%, #2196F3 100%)',
                      border: 'none'
                    }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Cargando...
                      </>
                    ) : (
                      isRegister ? 'Registrarse' : 'Iniciar sesión'
                    )}
                  </button>
                </form>

                {/* Cambiar entre login/register */}
                <div className="text-center mt-4">
                  <p className="text-secondary mb-0">
                    {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}
                    {' '}
                    <button
                      className="btn btn-link p-0 text-decoration-none"
                      onClick={() => setIsRegister(!isRegister)}
                      style={{ color: '#4CAF50' }}
                      disabled={loading}
                    >
                      {isRegister ? 'Inicia sesión' : 'Crea una cuenta'}
                    </button>
                  </p>
                </div>

                {/* Mensaje de prueba */}
                <div className="alert alert-warning text-center mt-4 mb-0 py-2" role="alert" style={{ background: '#0f3460', border: 'none', color: '#ffc107' }}>
                  <small>
                    ⚠️ Esta es una tienda de prueba - No se realizan pagos reales
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};