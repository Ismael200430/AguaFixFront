import { useState, useEffect } from 'react';
import { registerUser, loginUser, getReports, createReport } from './Services/api';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });

  const [reports, setReports] = useState([]);
  const [reportForm, setReportForm] = useState({
    address: '',
    description: '',
    severity: 'medium',
    reporterPhone: '',
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadReports = async () => {
    try {
      const data = await getReports();
      if (Array.isArray(data)) setReports(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) loadReports();
  }, [user]);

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

  const handleCreateReport = async (e) => {
    e.preventDefault();
    if (!photo) return alert('Por favor adjunta una foto de la fuga.');

    setLoading(true);
    const formData = new FormData();
    formData.append('address', reportForm.address);
    formData.append('description', reportForm.description);
    formData.append('severity', reportForm.severity);
    formData.append('reporterPhone', reportForm.reporterPhone);
    formData.append('photo', photo);

    try {
      await createReport(formData);
      setReportForm({ address: '', description: '', severity: 'medium', reporterPhone: '' });
      setPhoto(null);
      e.target.reset();
      await loadReports();
      alert('¡Reporte creado! Foto subida a S3 y alerta enviada por correo.');
    } catch (err) {
      alert(Array.isArray(err.message) ? err.message.join(', ') : err.message);
    } finally {
      setLoading(false);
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

      <section className="card-form">
        <h3>Reportar Nueva Fuga de Agua</h3>
        <form onSubmit={handleCreateReport} className="form-stack">
          <input
            type="text"
            placeholder="Dirección exacta (ej. Blvd. Aeropuerto #402)"
            required
            minLength={5}
            value={reportForm.address}
            onChange={(e) => setReportForm({ ...reportForm, address: e.target.value })}
          />
          <textarea
            placeholder="Descripción detallada de la fuga (mín. 10 caracteres)"
            required
            minLength={10}
            rows={3}
            value={reportForm.description}
            onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
          />
          <div className="form-row">
            <select
              value={reportForm.severity}
              onChange={(e) => setReportForm({ ...reportForm, severity: e.target.value })}
            >
              <option value="low">Severidad: Baja</option>
              <option value="medium">Severidad: Media</option>
              <option value="high">Severidad: Alta</option>
            </select>
            <input
              type="text"
              placeholder="Teléfono de contacto (10 dígitos)"
              required
              value={reportForm.reporterPhone}
              onChange={(e) => setReportForm({ ...reportForm, reporterPhone: e.target.value })}
            />
          </div>
          <label className="file-label">
            Evidencia fotográfica de la fuga:
            <input
              type="file"
              accept="image/*"
              required
              onChange={(e) => setPhoto(e.target.files[0])}
            />
          </label>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Subiendo a S3 y notificando...' : 'Enviar Reporte'}
          </button>
        </form>
      </section>

      <section>
        <h3>Reportes Registrados ({reports.length})</h3>
        <div className="reports-grid">
          {reports.map((report) => (
            <article key={report.id} className="report-card">
              {report.photoUrl && (
                <img src={report.photoUrl} alt={`Fuga en ${report.address}`} className="report-img" />
              )}
              <div className="report-body">
                <span className={`badge ${report.severity}`}>{report.severity}</span>
                <h4>{report.address}</h4>
                <p>{report.description}</p>
                <div className="report-footer">
                  <span>📞 {report.reporterPhone}</span>
                  <span>{report.isResolved ? '✅ Resuelto' : '⏳ Pendiente'}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;