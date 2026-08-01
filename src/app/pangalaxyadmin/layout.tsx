import { getAccessToken } from '@/app/utils/auth';
import { getMeAction } from '@/app/actions/auth-action';
import { redirect } from 'next/navigation';

export default async function PangalaxyAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = await getAccessToken();

  // 1. Authentication check
  if (!token || !token.value) {
    redirect('/auth');
  }

  // 2. Superadmin Authorization check
  const me = await getMeAction();
  if (!me) {
    redirect('/auth');
  }

  const userRole = (me.role || '').toLowerCase();
  const isSuperAdmin = userRole === 'admin' || userRole === 'superadmin';

  // If not superadmin, block access to Pangalaxy Admin global panel
  if (!isSuperAdmin) {
    const userStoreSlug =
      me.storeSlug ||
      me.store?.slug ||
      (me as any)?.data?.storeSlug ||
      (me as any)?.data?.store?.slug ||
      (me as any)?.user?.store?.slug;

    if (userStoreSlug) {
      redirect(`/${userStoreSlug}/admin`);
    } else {
      redirect('/');
    }
  }

  return <>{children}</>;
}
