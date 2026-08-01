'use client';

import { useState } from 'react';
import { authLoginAction, authRegisterAction, getMeAction } from '@/app/actions/auth-action';
import { getStoresAction } from '@/app/actions/store-action';
import { saveTokenAuth } from '@/app/utils/auth';
import { Eye, EyeOff, Lock, Mail, User, Loader2, LogIn, UserPlus } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

interface LoginFormProps {
  initialMode?: 'login' | 'register';
}

export default function LoginForm({ initialMode = 'login' }: LoginFormProps) {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get('mode');

  const [mode, setMode] = useState<'login' | 'register'>(
    modeParam === 'register' ? 'register' : initialMode
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Validation helpers
  const isNameValid = mode === 'login' || name.trim().length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isPasswordValid = password.length >= 8;
  const isFormValid = isNameValid && isEmailValid && isPasswordValid && !loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || loading) return;

    setLoading(true);
    setErrorMessage(null);

    try {
      // 1. Submit login or register action based on active mode
      const result = mode === 'register'
        ? await authRegisterAction({
          name: name.trim(),
          email: email.trim(),
          password,
        })
        : await authLoginAction({
          email: email.trim(),
          password,
        });

      if (!result.ok) {
        setErrorMessage(result.message || 'Erro no processamento. Tente novamente.');
        setLoading(false);
        return;
      }

      // 2. Extract token from result and write directly to document.cookie as browser fallback
      const token = (result.data as any)?.access_token;

      if (token) {
        document.cookie = `access-token=${token}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
        await saveTokenAuth(token);
      }

      // 3. Call /me endpoint to fetch principal user & store details
      const meData = await getMeAction();

      let targetStoreSlug =
        (meData as any)?.storeSlug ||
        (meData as any)?.store?.slug ||
        (meData as any)?.data?.storeSlug ||
        (meData as any)?.data?.store?.slug ||
        (meData as any)?.user?.store?.slug ||
        (meData as any)?.stores?.[0]?.slug ||
        (meData as any)?.data?.stores?.[0]?.slug;

      // 4. Fallback: if /me doesn't include storeSlug directly, fetch available stores
      if (!targetStoreSlug) {
        const stores = await getStoresAction();
        if (stores && stores.length > 0) {
          targetStoreSlug = stores[0].slug;
        }
      }

      // 5. Redirect automatically to user's store admin page or root
      if (targetStoreSlug) {
        window.location.href = `/${targetStoreSlug}/admin`;
      } else {
        window.location.href = '/';
      }
    } catch (err: any) {
      setErrorMessage('Erro de conexão com o servidor. Tente novamente.');
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert('Autenticação com o Google será ativada em breve!');
  };

  return (
    <div className="w-full space-y-6">
      {/* Tab Switcher: Entrar / Criar Conta */}
      <div className="flex p-1 bg-slate-100 rounded-2xl border border-slate-200/80">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setErrorMessage(null);
          }}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer ${mode === 'login'
            ? 'bg-white text-slate-900 shadow-sm shadow-slate-900/5'
            : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <LogIn className="h-3.5 w-3.5" />
          <span>Entrar</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode('register');
            setErrorMessage(null);
          }}
          className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer ${mode === 'register'
            ? 'bg-white text-slate-900 shadow-sm shadow-slate-900/5'
            : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <UserPlus className="h-3.5 w-3.5" />
          <span>Criar Conta</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <div className="p-3.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl font-medium animate-fadeIn flex items-center justify-between">
            <span>{errorMessage}</span>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-rose-500 hover:text-rose-800 ml-2 font-bold"
            >
              ×
            </button>
          </div>
        )}

        {/* Name Input (Register mode only) */}
        {mode === 'register' && (
          <div className="space-y-1 animate-fadeIn">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Nome / Nome da Loja
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Pizzaria Fortaleza"
                disabled={loading}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white transition-all disabled:opacity-50"
                required={mode === 'register'}
              />
            </div>
            {name.length > 0 && name.trim().length < 3 && (
              <span className="text-[11px] text-rose-500 font-medium ml-1">
                O nome deve ter no mínimo 3 caracteres
              </span>
            )}
          </div>
        )}

        {/* Email Input */}
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            E-mail
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Mail className="h-4 w-4" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              disabled={loading}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white transition-all disabled:opacity-50"
              required
            />
          </div>
          {email.length > 0 && !isEmailValid && (
            <span className="text-[11px] text-rose-500 font-medium ml-1">
              Informe um e-mail válido
            </span>
          )}
        </div>

        {/* Password Input */}
        <div className="space-y-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-4 w-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              disabled={loading}
              className="w-full pl-10 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:bg-white transition-all disabled:opacity-50"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {password.length > 0 && !isPasswordValid && (
            <span className="text-[11px] text-rose-500 font-medium ml-1">
              A senha deve ter no mínimo 8 caracteres
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isFormValid || loading}
          className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white transition-all duration-200 flex items-center justify-center space-x-2 shadow-md shadow-[#0D9488]/20 ${!isFormValid || loading
            ? 'bg-[#0D9488]/60 text-white/80 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-[#0D9488] to-[#14B8A6] hover:brightness-105 active:scale-[0.99]'
            }`}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{mode === 'register' ? 'Criando conta...' : 'Entrando...'}</span>
            </>
          ) : (
            <>
              {mode === 'register' ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
              <span>{mode === 'register' ? 'Criar Conta' : 'Entrar'}</span>
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="relative flex items-center justify-center my-6">
        <div className="border-t border-slate-200 w-full"></div>
        <span className="bg-white px-3 text-xs font-medium text-slate-400 uppercase tracking-wider absolute">
          ou
        </span>
      </div>

      {/* Extensible Google Auth Button */}
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={true}
        className="w-full py-3 px-4  opacity-50 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-all flex items-center justify-center space-x-3 shadow-xs hover:border-slate-300 active:scale-[0.99]"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
        <span>Continuar com o Google</span>
      </button>
    </div>
  );
}
