import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'student';
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  signup: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([]);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Admin login
    if (username === 'admin' && password === 'admin123@') {
      setUser({
        id: 'admin',
        username: 'admin',
        email: 'admin@system.com',
        role: 'admin'
      });
      return true;
    }

    // Student login
    const student = registeredUsers.find(u => u.username === username);
    if (student) {
      setUser(student);
      return true;
    }

    return false;
  };

  const signup = async (username: string, email: string, password: string): Promise<boolean> => {
    // Check if username or email already exists
    const exists = registeredUsers.some(u => u.username === username || u.email === email);
    if (exists) return false;

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return false;

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      role: 'student'
    };

    setRegisteredUsers(prev => [...prev, newUser]);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};