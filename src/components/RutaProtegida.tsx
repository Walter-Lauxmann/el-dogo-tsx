// src/components/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const RutaProtegida = () => {
  const { user, loading } = useAuth();

  // Mientras lee el localStorage, mostramos una pantalla de carga bonita con Tailwind
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  // Si no hay usuario guardado, ¡luz roja! Lo mandamos al login 🔴
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si hay usuario, ¡luz verde! Dejamos que pase a las rutas internas 🟢
  return <Outlet />;
};