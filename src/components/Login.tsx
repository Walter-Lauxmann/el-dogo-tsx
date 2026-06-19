// src/components/Login.tsx
import { useNavigate } from 'react-router-dom'; // <-- Importamos
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate(); // <-- Inicializamos el timón
  
  // 1. Estados para controlar el formulario con tipos explícitos
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  
  // Estados para el manejo de la interfaz (Cargando y Errores)
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Si el componente se monta y detecta que ya hay un usuario logueado, lo saca de aquí de una patada
  useEffect(() => {
    if (user) {
      navigate('/mascotas', { replace: true });
    }
  }, [user, navigate]);
  
  // 2. Manejador del envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Validación básica antes de molestar al backend
    if (!email || !password) {
      setError('Por favor, completa todos los campos.');
      setIsSubmitting(false);
      return;
    }

    // 3. Disparamos la magia hacia NestJS a través de nuestro Hook
    const resultado = await login(email, password);
    setIsSubmitting(false);

    setIsSubmitting(false);

    if (!resultado.success) {
      setError(resultado.message || 'Credenciales incorrectas.');
    } else {
      navigate('/mascotas', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-purple-100 transform transition-all">
        
        {/* Encabezado Estético */}
        <div className="text-center mb-8">
          <div className="bg-indigo-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl shadow-lg shadow-indigo-200 mb-3">
            🐾
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">El Dogo</h2>
          <p className="text-sm text-gray-500 mt-1">Gestión Veterinaria Privada</p>
        </div>

        {/* Alerta de Error Dinámica */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-xl animate-shake">
            <div className="flex">
              <div className="flex-shrink-0">❌</div>
              <div className="ml-3">
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-700 placeholder-gray-400 bg-gray-50/50"
              placeholder="ejemplo@veterinaria.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-700 placeholder-gray-400 bg-gray-50/50"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-100 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                Verificando...
              </>
            ) : (
              'Ingresar al Sistema'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};