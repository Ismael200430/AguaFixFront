import { useState } from 'react';
import { registerUser, loginUser } from './Services/api';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const data = isRegister
        ? await registerUser(authForm)
        : await loginUser({ email: authForm.email, password: authForm.password });
      setUser(data);
    } catch (err) {
      alert(Array.isArray(err.message) ? err.message.join(', ') : err.message);
    }
  };

  if (!user) {
    return (
      <div className="auth-container">
        <h2>💧 AguaFix - {isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
        <form onSubmit={handleAuth} className="form-stack">
          {isRegister && (
            <input
              type="text"
              placeholder="Nombre completo"
              required
              value={authForm.name}
              onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
            />
          )}
          <input
            type="email"
            placeholder="Correo electrónico"
            required
            value={authForm.email}
            onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Contraseña (mín. 6 caracteres)"
            required
            value={authForm.password}
            onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
          />
          <button type="submit" className="btn-primary">
            {isRegister ? 'Registrarse' : 'Entrar'}
          </button>
        </form>
        <p className="toggle-link" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}
        </p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="header">
        <h1>💧 Portal Ciudadano AguaFix</h1>
        <button onClick={() => setUser(null)} className="btn-secondary">Cerrar Sesión</button>
      </header>
      <p>Bienvenido al sistema de reportes ciudadanos.</p>
    </div>
  );
}

export default App;