const API_URL = import.meta.env.VITE_API_URL;

export const registerUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Error al registrar usuario');
  return data;
};

export const loginUser = async (credentials) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Credenciales inválidas');
  return data;
};

export const getReports = async () => {
  const res = await fetch(`${API_URL}/reports`);
  const data = await res.json();
  if (!res.ok) throw new Error('Error al obtener los reportes');
  return data;
};

export const createReport = async (formData) => {
  const res = await fetch(`${API_URL}/reports`, {
    method: 'POST',
    body: formData, // Sin Content-Type manual para que el navegador genere el boundary
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Error al crear el reporte');
  return data;
};