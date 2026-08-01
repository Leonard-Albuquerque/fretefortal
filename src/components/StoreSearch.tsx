'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Clock, ArrowRight, Store as StoreIcon, HelpCircle } from 'lucide-react';

interface Store {
  id: string;
  slug: string;
  name: string;
  address: string;
  operatingHours: string;
  pickupEnabled: boolean;
  logoUrl: string | null;
  hasDelivery: boolean;
  pickupPointsCount: number;
}

interface StoreSearchProps {
  initialStores: Store[];
}

export default function StoreSearch({ initialStores }: StoreSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStores = initialStores.filter((store) =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-fadeIn">
      {/* Search Input Container */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#0D9488]/15 via-[#FF8A65]/15 to-[#0D9488]/15 rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500 group-focus-within:opacity-80"></div>
        <div className="relative bg-white border border-[#EAE4DC] rounded-2xl p-2 shadow-lg shadow-slate-900/5 flex items-center focus-within:border-[#0D9488] transition-colors">
          <Search className="h-5 w-5 text-slate-400 ml-4 flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Digite o nome da loja ou endereço..."
            className="w-full px-4 py-3 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none font-medium text-base"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mr-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Register Callout Banner for Store Owners */}
      <div className="p-4 bg-gradient-to-r from-[#F0FDFA] via-[#FFFDFB] to-[#FFF4F0] border border-[#CCFBF1] rounded-2xl flex items-center justify-between shadow-2xs">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-[#0D9488] text-white rounded-xl shadow-xs">
            <StoreIcon className="h-4 w-4" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            Possui uma loja?
          </span>
        </div>

        <Link
          href="/auth?mode=register"
          className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#0D9488] to-[#14B8A6] hover:brightness-105 rounded-xl transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer"
        >
          <span>Registrar-se</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Stores List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            {filteredStores.length === 1 ? '1 loja encontrada' : `${filteredStores.length} lojas encontradas`}
          </h2>
        </div>

        {filteredStores.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredStores.map((store) => (
              <Link
                key={store.id}
                href={`/${store.slug}`}
                className="group relative bg-[#FFFDFB] border border-[#F1ECE6] hover:border-[#0D9488]/40 rounded-2xl p-5 shadow-sm shadow-slate-900/5 hover:shadow-md hover:shadow-slate-900/10 transition-all duration-300 flex items-center justify-between overflow-hidden"
              >
                <div className="flex items-center space-x-4">
                  {/* Store Logo / Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/80 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-2xs overflow-hidden">
                    {store.logoUrl ? (
                      <img src={store.logoUrl} alt={store.name} className="w-full h-full object-contain p-1 rounded-xl" />
                    ) : (
                      <StoreIcon className="h-6 w-6 text-[#0D9488]" />
                    )}
                  </div>

                  {/* Store Information */}
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-[#0D9488] transition-colors flex items-center space-x-2">
                      <span>{store.name}</span>
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate max-w-[220px] sm:max-w-[320px]">{store.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow Action Icon */}
                <div className="pl-4 flex items-center space-x-2 text-slate-400 group-hover:text-[#0D9488] group-hover:translate-x-1 transition-all duration-300">
                  <span className="text-xs font-bold hidden sm:inline">Consultar Frete</span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white border border-[#F1ECE6] rounded-2xl p-8 space-y-3 shadow-xs">
            <HelpCircle className="h-8 w-8 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-700">Nenhuma loja encontrada</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Não encontramos estabelecimentos correspondentes ao termo de busca "{searchTerm}".
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
