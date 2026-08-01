import LoginForm from '@/components/auth/LoginForm';
import { getAccessToken } from '@/app/utils/auth';
import { getMeAction } from '@/app/actions/auth-action';
import { getStoresAction } from '@/app/actions/store-action';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Autenticação - Cobertura085',
  description: 'Entre ou crie uma conta para gerenciar sua loja no Cobertura085.',
};

interface AuthPageProps {
  searchParams: Promise<{ mode?: string }>;
}

export default async function AuthPage({ searchParams }: AuthPageProps) {
  const { mode } = await searchParams;
  const token = await getAccessToken();

  // If already authenticated, fetch /me or fallback to stores and redirect directly to store admin or root
  if (token && token.value) {
    const meData = await getMeAction();
    let targetStoreSlug =
      (meData as any)?.storeSlug ||
      (meData as any)?.store?.slug ||
      (meData as any)?.data?.storeSlug ||
      (meData as any)?.data?.store?.slug ||
      (meData as any)?.user?.store?.slug ||
      (meData as any)?.stores?.[0]?.slug ||
      (meData as any)?.data?.stores?.[0]?.slug;

    if (!targetStoreSlug) {
      const stores = await getStoresAction();
      if (stores && stores.length > 0) {
        targetStoreSlug = stores[0].slug;
      }
    }

    if (targetStoreSlug) {
      redirect(`/${targetStoreSlug}/admin`);
    } else {
      redirect('/');
    }
  }

  const initialMode = mode === 'register' ? 'register' : 'login';

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDFB] text-slate-800 transition-colors">
      <header className="bg-white/80 backdrop-blur-md border-b border-[#F1ECE6] py-3.5 sticky top-0 z-50 shadow-sm shadow-slate-900/5">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <img src="/logo.png" alt="Cobertura085 Logo" className="object-contain w-9 rounded-lg" />
            <span className="font-bold text-lg text-slate-900 tracking-tight">Cobertura085</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md bg-white border border-[#F1ECE6] rounded-3xl p-8 shadow-xl shadow-slate-900/5 space-y-6 animate-fadeIn">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Acesse sua Conta
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Entre ou cadastre-se para gerenciar sua loja e taxas de frete.
            </p>
          </div>

          <Suspense fallback={<div className="text-center text-xs text-slate-400 py-4">Carregando formulário...</div>}>
            <LoginForm initialMode={initialMode} />
          </Suspense>
        </div>
      </main>

      <footer className="py-6 border-t border-[#F1ECE6] bg-white/60 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Cobertura085. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
