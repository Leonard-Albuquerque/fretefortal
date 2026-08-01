import AdminSidebar from '@/components/AdminSidebar';
import LogoutButton from '@/components/auth/LogoutButton';
import { getStoreBySlugAction, getStoresAction } from '@/app/actions/store-action';
import { getMeAction } from '@/app/actions/auth-action';
import { getAccessToken } from '@/app/utils/auth';
import { notFound, redirect } from 'next/navigation';

export const metadata = {
  title: 'Cobertura085 Admin - Painel de Controle',
  description: 'Gerenciamento de taxas de frete por bairro em Fortaleza',
};

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const token = await getAccessToken();

  // 1. Authentication check: redirect to clean /auth route if missing token
  if (!token || !token.value) {
    redirect('/auth');
  }

  // 2. Fetch authenticated user identity & store permissions via /me
  const me = await getMeAction();
  if (!me) {
    redirect('/auth');
  }

  const userRole = (me.role || '').toLowerCase();
  let userStoreSlug =
    me.storeSlug ||
    me.store?.slug ||
    (me as any)?.data?.storeSlug ||
    (me as any)?.data?.store?.slug ||
    (me as any)?.user?.store?.slug;

  // Fallback: if /me doesn't include storeSlug directly, verify against user's accessible stores
  if (!userStoreSlug) {
    const userStores = await getStoresAction();
    if (userStores && userStores.length > 0) {
      userStoreSlug = userStores[0].slug;
    }
  }

  const isSuperAdmin = userRole === 'admin' || userRole === 'superadmin';

  // 3. Strict Store Ownership Security Check:
  // Prevent regular store users from accessing another store's admin panel
  if (!isSuperAdmin && userStoreSlug && userStoreSlug !== storeSlug) {
    console.warn(
      `[SECURITY] Unauthorized admin access attempt by user ${me.email || me.id} to store /${storeSlug}/admin. Redirecting to authorized store /${userStoreSlug}/admin.`
    );
    redirect(`/${userStoreSlug}/admin`);
  }

  // 4. Verify store exists
  const store = await getStoreBySlugAction(storeSlug);

  if (!store) {
    notFound();
  }

  return (
    <div className="flex min-h-screen bg-[#FFFDFB] text-slate-800 transition-colors animate-fadeIn">
      <AdminSidebar />
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <header className="h-16 border-b border-[#F1ECE6] bg-white/80 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 z-10 flex-shrink-0 transition-colors shadow-sm shadow-slate-900/5">
          <div className="flex items-center space-x-3 overflow-hidden">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider truncate">
              Painel
            </h2>
            <span className="text-slate-300">|</span>
            <span className="text-md sm:text-sm font-medium text-slate-500 truncate">
              {store.name}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <LogoutButton storeSlug={storeSlug} />
          </div>
        </header>
        <div className="flex-1 px-4 sm:px-8 pt-6 sm:pt-8 pb-28 md:pb-10">
          {children}
        </div>
      </main>
    </div>
  );
}
