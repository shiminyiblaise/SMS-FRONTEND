import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppProvider';
import { ThemeProvider } from './components/theme-provider';
import AppLayout from './components/AppLayout';
import LoginForm from './components/LoginForm';
import StudentLayout from './components/StudentLayout';
import './App.css';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  if (user?.role === 'student') {
    return <StudentLayout />;
  }


  return <AppLayout />;
};

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
