import React from 'react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  title?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ title = 'Pet Shop' }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">{title}</h1>
        
        <div className="flex items-center gap-4">
          <span className="text-gray-700">
            Hola, {user?.name} 👋
          </span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
};