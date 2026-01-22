import React, { useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Briefcase } from 'lucide-react';
import { api } from '@/app/lib/api';

interface AuthPageProps {
  onLogin: (user: { name: string; email: string; businessType: string }) => void;
  openModal?: 'login' | 'register' | null;
  onCloseModal?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin, openModal = null, onCloseModal }) => {
  const { t } = useLanguage();
  const [openDialog, setOpenDialog] = useState<'login' | 'register' | null>(openModal || null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    password: '',
    businessType: '',
  });

  // Sync with external openModal prop
  React.useEffect(() => {
    setOpenDialog(openModal);
  }, [openModal]);

  const handleClose = () => {
    setOpenDialog(null);
    onCloseModal?.();
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await api.auth.login(loginData);
      localStorage.setItem('token', token);
      handleClose();
      onLogin(user);
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await api.auth.register(registerData);
      localStorage.setItem('token', token);
      handleClose();
      onLogin(user);
    } catch (err: any) {
      setError(err?.message || 'Register failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Login Dialog */}
      <Dialog open={openDialog === 'login'} onOpenChange={(open) => {
        if (!open) handleClose();
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              {t.login}
            </DialogTitle>
            <DialogDescription>{t.welcome}</DialogDescription>
          </DialogHeader>
          {error && (
            <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login-email">{t.email}</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="user@example.com"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-password">{t.password}</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? '...' : t.login}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Register Dialog */}
      <Dialog open={openDialog === 'register'} onOpenChange={(open) => {
        if (!open) handleClose();
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              {t.register}
            </DialogTitle>
            <DialogDescription>{t.welcome}</DialogDescription>
          </DialogHeader>
          {error && (
            <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="register-name">{t.fullName}</Label>
              <Input
                id="register-name"
                type="text"
                placeholder="John Doe"
                value={registerData.fullName}
                onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-email">{t.email}</Label>
              <Input
                id="register-email"
                type="email"
                placeholder="user@example.com"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-password">{t.password}</Label>
              <Input
                id="register-password"
                type="password"
                placeholder="••••••••"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-business">{t.businessType}</Label>
              <Input
                id="register-business"
                type="text"
                placeholder="Retail, IT, Restaurant..."
                value={registerData.businessType}
                onChange={(e) => setRegisterData({ ...registerData, businessType: e.target.value })}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? '...' : t.register}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
