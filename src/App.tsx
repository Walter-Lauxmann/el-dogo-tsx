// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './components/Login';
import { RutaProtegida } from './components/RutaProtegida';
import { useAuth } from './hooks/useAuth';

// Un componente rápido y temporal para la vista de Mascotas estilizado con Tailwind
const PanelMascotas = () => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">🐾 Panel de Mascotas</h1>
            <p className="text-sm text-gray-500">Bienvenido: <span className="font-semibold text-indigo-600">{user?.email}</span> ({user?.rol})</p>
          </div>
          <button 
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all"
          >
            Cerrar Sesión
          </button>
        </div>
        <p className="text-gray-600">¡Aquí listaremos los perritos y gatitos consumidos desde tu API de NestJS en el próximo paso! 🚀</p>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Protegidas (Requieren Login) */}
        <Route path="/" element={<RutaProtegida />}>
          <Route path="mascotas" element={<PanelMascotas />} />
          {/* Si entran a la raíz /, los mandamos directo a mascotas */}
          <Route path="" element={<Navigate to="/mascotas" replace />} />
        </Route>

        {/* Comodín: Cualquier otra ruta redirige al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;