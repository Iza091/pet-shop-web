import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { connectSocket, disconnectSocket } from '../services/socket';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextData {
  user: User | null;
  users: User[];
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUsers: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      setUser(JSON.parse(userData));
      connectSocket(token);
      fetchUsers();
    }
    setLoading(false);
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users/all');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

const login = async (email: string, password: string) => {
  try {
    const response = await api.post('/users/login', { email, password });
    const { user, token } = response.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    connectSocket(token);
    await fetchUsers();
    
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
};

  const register = async (name: string, email: string, password: string) => {
    const response = await api.post('/users/register', { name, email, password });
    const { user, token } = response.data;

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    connectSocket(token);
    await fetchUsers();
  };

const logout = () => {
  // Limpiar localStorage
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  // Desconectar WebSocket
  disconnectSocket();
  
  // Limpiar estado
  setUser(null);
  setUsers([]);
  
};

  return (
    <AuthContext.Provider value={{ user, users, loading, login, register, logout, fetchUsers }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);