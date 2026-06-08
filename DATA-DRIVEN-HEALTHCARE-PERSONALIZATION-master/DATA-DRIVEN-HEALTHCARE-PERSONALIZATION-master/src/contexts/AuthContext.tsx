import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  profileImage?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'patient' | 'doctor') => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    // Check if user is stored in localStorage (for demo purposes)
    const storedUser = localStorage.getItem('health_advisory_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    // In a real app, this would be an API call to your backend
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Mock user for demo
        if (email === 'doctor@example.com' && password === 'password') {
          const user = {
            id: '1',
            name: 'Dr. Jane Smith',
            email: 'doctor@example.com',
            role: 'doctor' as const,
            profileImage: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
          };
          setUser(user);
          setIsAuthenticated(true);
          localStorage.setItem('health_advisory_user', JSON.stringify(user));
          resolve();
        } else if (email === 'patient@example.com' && password === 'password') {
          const user = {
            id: '2',
            name: 'John Doe',
            email: 'patient@example.com',
            role: 'patient' as const
          };
          setUser(user);
          setIsAuthenticated(true);
          localStorage.setItem('health_advisory_user', JSON.stringify(user));
          resolve();
        } else if (email === 'admin@example.com' && password === 'password') {
          const user = {
            id: '3',
            name: 'Admin User',
            email: 'admin@example.com',
            role: 'admin' as const
          };
          setUser(user);
          setIsAuthenticated(true);
          localStorage.setItem('health_advisory_user', JSON.stringify(user));
          resolve();
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const register = async (name: string, email: string, password: string, role: 'patient' | 'doctor') => {
    // Simulate API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Mock registration
        const user = {
          id: Math.random().toString(36).substring(2, 9),
          name,
          email,
          role
        };
        setUser(user);
        setIsAuthenticated(true);
        localStorage.setItem('health_advisory_user', JSON.stringify(user));
        resolve();
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('health_advisory_user');
  };

  const value = {
    user,
    isAuthenticated,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};