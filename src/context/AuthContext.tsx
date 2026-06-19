// src/context/AuthContext.tsx
import { createContext, useState, type ReactNode } from 'react';
import axios from 'axios';
import api from '../services/api';

// 1. Definimos la interfaz de cómo luce nuestro Usuario
export interface User {
  email: string;
  rol: string;
}

// 2. Definimos qué cosas va a exponer nuestro Contexto a toda la app
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, passwordPlain: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

// 3. Creamos el contexto con el tipo que definimos arriba
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Tipamos los props del Proveedor (necesita recibir hijos que sean componentes de React)
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // 1. Inicializamos el estado leyendo directamente el localStorage (¡Adiós useEffect!)
  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      return JSON.parse(savedUser) as User;
    }
    return null;
  });

  // Como ya calculamos el usuario al nacer el componente, loading arranca en false
  const [loading] = useState<boolean>(false);

  const login = async (email: string, passwordPlain: string) => {
    try {
      // Tipamos la respuesta esperada del backend de NestJS
      const response = await api.post<{ token: string; user: User }>('/auth/login', { 
        email, 
        passwordPlain 
      });
      
      const { token, user: userData } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));

      setUser(userData);
      return { success: true };
    } catch (error: unknown) {
    // Usamos la herramienta nativa de Axios para verificar si el error viene de la API
      if (axios.isAxiosError(error)){
        return { 
            success: false, 
            message: error.response?.data?.message || 'Error al iniciar sesión' 
        };
      }
      // Si es un error genérico que no es de Axios (ej. corte de internet o código roto)
      return { 
        success: false, 
        message: 'Ocurrió un error inesperado' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;