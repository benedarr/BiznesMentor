import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { LanguageSelector } from './components/LanguageSelector';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';

type AppState = 'language' | 'auth' | 'dashboard';

interface User {
  name: string;
  email: string;
  businessType: string;
}

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => {
    const hasSelectedLanguage = localStorage.getItem('language');
    const hasUser = localStorage.getItem('user');
    
    if (!hasSelectedLanguage) return 'language';
    if (!hasUser) return 'auth';
    return 'dashboard';
  });

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLanguageComplete = () => {
    setAppState('auth');
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setAppState('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setAppState('auth');
  };

  return (
    <LanguageProvider>
      {appState === 'language' && <LanguageSelector onComplete={handleLanguageComplete} />}
      {appState === 'auth' && <AuthPage onLogin={handleLogin} />}
      {appState === 'dashboard' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </LanguageProvider>
  );
}
