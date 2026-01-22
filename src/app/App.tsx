import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { api } from './lib/api';

interface User {
  name: string;
  email: string;
  businessType: string;
}

export default function App() {
  // Always start with dashboard, language selector is in header
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [showAuthModal, setShowAuthModal] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    // If token exists but user is missing/outdated, refresh from backend
    const token = localStorage.getItem('token');
    if (!token) return;
    api.auth
      .me()
      .then((me) => {
        setUser(me);
        localStorage.setItem('user', JSON.stringify(me));
      })
      .catch(() => {
        // token invalid
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      });
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setShowAuthModal(null);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setShowAuthModal(null);
  };

  return (
    <LanguageProvider>
      <Dashboard 
        user={user} 
        onLogout={handleLogout}
        onOpenAuth={(type) => setShowAuthModal(type)}
      />
      <AuthPage 
        onLogin={handleLogin}
        openModal={showAuthModal}
        onCloseModal={() => setShowAuthModal(null)}
      />
    </LanguageProvider>
  );
}
