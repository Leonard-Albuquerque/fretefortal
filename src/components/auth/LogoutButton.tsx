'use client';

import { logoutAction } from '@/app/actions/auth-action';
import { removeAccessToken } from '@/app/utils/auth';
import { LogOut } from 'lucide-react';

interface LogoutButtonProps {
  storeSlug: string;
}

export default function LogoutButton({ storeSlug }: LogoutButtonProps) {
  const handleLogout = async () => {
    // 1. Clear cookie on browser DOM directly
    document.cookie = 'access-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    
    // 2. Clear cookie on server via Server Action
    try {
      await removeAccessToken();
      await logoutAction();
    } catch (e) {
      console.error('Error removing session token:', e);
    }

    // 3. Redirect to the public store page /NOMEDALOJA
    window.location.href = `/${storeSlug}`;
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-xl transition-all shadow-2xs hover:shadow-xs active:scale-[0.98] cursor-pointer"
      title="Sair do painel e ir para a página da loja"
    >
      <LogOut className="h-3.5 w-3.5" />
      <span>Sair</span>
    </button>
  );
}
