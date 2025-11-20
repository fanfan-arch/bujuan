import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export const Login: React.FC = () => {
  const { login, error } = useAuth();
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(username, password);
    } catch (e) {
      // error handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/20 rounded-full blur-[100px] animate-pulse-slow"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-neon/10 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>
      </div>

      <div className="z-10 w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-white tracking-tighter mb-2">
            {t('app_title')}<span className="text-brand-neon">{t('app_subtitle')}</span>
          </h1>
          <p className="text-gray-400 uppercase tracking-widest text-xs">{t('login_subtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-3xl border border-gray-800 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">{t('login_welcome')}</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-brand-red/20 border border-brand-red/50 rounded text-brand-red text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('username_placeholder')}
                className="w-full bg-gray-800 text-white px-4 py-3 rounded-xl border border-gray-700 focus:border-brand-neon focus:ring-1 focus:ring-brand-neon outline-none transition-all placeholder-gray-600"
              />
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('password_placeholder')}
                className="w-full bg-gray-800 text-white px-4 py-3 rounded-xl border border-gray-700 focus:border-brand-neon focus:ring-1 focus:ring-brand-neon outline-none transition-all placeholder-gray-600"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-black uppercase tracking-wider transition-all transform hover:scale-[1.02] ${
                loading ? 'bg-gray-600' : 'bg-brand-neon hover:bg-white shadow-[0_0_20px_rgba(0,255,157,0.3)]'
              }`}
            >
              {loading ? '...' : t('btn_login')}
            </button>
          </div>
          
          <p className="mt-6 text-center text-gray-600 text-xs">
            {t('login_admin_hint')} <br/> 
            <span className="text-brand-neon">Demo: user / 123456</span>
          </p>
        </form>
      </div>
    </div>
  );
};