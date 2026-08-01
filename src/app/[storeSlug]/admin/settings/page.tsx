import { getStoreBySlugAction } from '@/app/actions/store-action';
import SettingsForm from '@/components/SettingsForm';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ storeSlug: string }>;
}

export default async function SettingsPage({ params }: PageProps) {
  const { storeSlug } = await params;

  const store = await getStoreBySlugAction(storeSlug);
  if (!store) {
    notFound();
  }

  const serializedStore = {
    id: store.id,
    name: store.name,
    whatsapp: store.whatsapp,
    address: store.address,
    operatingHours: store.operatingHours,
    pickupEnabled: store.pickupEnabled,
    logoUrl: store.logoUrl || undefined,
    bannerUrl: store.bannerUrl || undefined,
    description: store.description || undefined,
    instagram: store.instagram || undefined,
    catalogUrl: store.catalogUrl || undefined,
    websiteUrl: store.websiteUrl || undefined,
    lineOfBusiness: store.lineOfBusiness || undefined,
    customLineOfBusiness: store.customLineOfBusiness || undefined,
    operatingHoursJson: store.operatingHoursJson ? JSON.parse(JSON.stringify(store.operatingHoursJson)) : undefined,
    deliveryTimeDefault: store.deliveryTimeDefault || undefined,
    deliveryAvailableMsg: store.deliveryAvailableMsg || undefined,
    deliveryUnavailableMsg: store.deliveryUnavailableMsg || undefined,
    sameDayCutoff: store.sameDayCutoff || undefined,
    cutoffMessage: store.cutoffMessage || undefined,
    pickupPoints: (store.pickupPoints || []).map((p: any) => ({
      id: p.id,
      name: p.name || '',
      address: p.address,
      latitude: p.latitude ?? undefined,
      longitude: p.longitude ?? undefined,
      instructions: p.instructions || '',
    })),
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col justify-center min-h-[calc(100vh-12rem)] space-y-6 py-1 animate-fadeIn">
      <div className="w-full">
        <SettingsForm initialStore={serializedStore} />
      </div>
    </div>
  );
}
