import { getStoreBySlugAction } from '@/app/actions/store-action';
import { getStoreNeighborhoodsAction } from '@/app/actions/neighborhood-action';
import PublicLookup from '@/components/PublicLookup';
import { Building2 } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ storeSlug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { storeSlug } = await params;
  try {
    const store = await getStoreBySlugAction(storeSlug);

    return {
      title: store ? `Consulte seu Frete - ${store.name}` : 'Consulte seu Frete - Fortaleza',
      description: `Descubra rapidamente se entregamos no seu bairro, o valor da taxa de entrega e o prazo para ${store?.name || 'sua loja'}.`,
    };
  } catch (e) {
    return {
      title: 'Consulte seu Frete - Fortaleza',
      description: 'Descubra rapidamente se entregamos no seu bairro, o valor da taxa de entrega e o prazo para sua loja.',
    };
  }
}

export default async function StoreHome({ params }: PageProps) {
  const { storeSlug } = await params;

  const store = await getStoreBySlugAction(storeSlug);
  if (!store) {
    notFound();
  }

  const dbNeighborhoods = await getStoreNeighborhoodsAction(store.id);

  const initialNeighborhoods = (dbNeighborhoods || []).map((n: any) => ({
    id: n.id,
    name: n.baseNeighborhood?.name || n.name,
    officialName: n.baseNeighborhood?.officialName || n.officialName,
    deliveryEnabled: n.deliveryEnabled,
    fee: Number(n.fee),
    deliveryTime: n.deliveryTime,
    minimumOrder: n.minimumOrder ? Number(n.minimumOrder) : null,
    freeDeliveryThreshold: n.freeDeliveryThreshold ? Number(n.freeDeliveryThreshold) : null,
    notes: n.notes,
  }));

  const serializedPickupPoints = (store.pickupPoints || []).map((p: any) => ({
    id: p.id,
    name: p.name || '',
    address: p.address,
    latitude: p.latitude ?? undefined,
    longitude: p.longitude ?? undefined,
    instructions: p.instructions || '',
  }));

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDFB] text-slate-800 transition-colors">
      {/* Top Navbar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[#F1ECE6] sticky top-0 z-50 transition-colors shadow-sm shadow-slate-900/5">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5">
            {store.logoUrl ? (
              <div className="flex items-center">
                <img src={store.logoUrl} alt={store.name} className="object-contain w-9 h-9 rounded-xl border border-slate-100 shadow-xs" />
              </div>
            ) : (
              <div className="bg-gradient-to-r from-[#0D9488] to-[#14B8A6] p-2 rounded-xl text-white shadow-xs">
                <Building2 className="h-5 w-5" />
              </div>
            )}
            <span className="font-bold text-lg text-slate-900 tracking-tight">{store.name}</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-[#FFFDFB] flex flex-col">
        <PublicLookup
          storeSlug={storeSlug}
          storeName={store.name}
          storeWhatsapp={store.whatsapp}
          pickupEnabled={store.pickupEnabled}
          storeAddress={store.address}
          operatingHours={store.operatingHours}
          initialNeighborhoods={initialNeighborhoods}
          logoUrl={store.logoUrl || undefined}
          bannerUrl={store.bannerUrl || undefined}
          description={store.description || undefined}
          instagram={store.instagram || undefined}
          catalogUrl={store.catalogUrl || undefined}
          websiteUrl={store.websiteUrl || undefined}
          deliveryTimeDefault={store.deliveryTimeDefault || undefined}
          deliveryAvailableMsg={store.deliveryAvailableMsg || undefined}
          deliveryUnavailableMsg={store.deliveryUnavailableMsg || undefined}
          sameDayCutoff={store.sameDayCutoff || undefined}
          cutoffMessage={store.cutoffMessage || undefined}
          pickupPoints={serializedPickupPoints}
        />
      </main>
    </div>
  );
}
