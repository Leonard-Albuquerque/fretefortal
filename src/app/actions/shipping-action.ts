"use server";

import useService from "../hooks/use-service";
import { ILookupResultResponse, IAddressSuggestionItem } from "@/app/types";

const { shippingService } = useService();

export type LookupResult = ILookupResultResponse;
export type AddressSuggestion = IAddressSuggestionItem;

export async function lookupCepAction(storeSlug: string, rawCep: string): Promise<ILookupResultResponse> {
  try {
    return await shippingService.lookupCep({ storeSlug, cep: rawCep });
  } catch (error: any) {
    return {
      success: false,
      error: error?.response?.data?.error || error?.message || 'Erro ao consultar CEP.',
    };
  }
}

export async function lookupAddressAction(storeSlug: string, rawAddress: string): Promise<ILookupResultResponse> {
  try {
    return await shippingService.lookupAddress({ storeSlug, address: rawAddress });
  } catch (error: any) {
    return {
      success: false,
      error: error?.response?.data?.error || error?.message || 'Erro ao buscar endereço.',
    };
  }
}

export async function searchAddressSuggestionsAction(query: string): Promise<IAddressSuggestionItem[]> {
  try {
    const suggestions = await shippingService.getAddressSuggestions(query);
    return (suggestions || []).map((s: IAddressSuggestionItem) => ({
      display_name: s.display_name || '',
      bairro: s.bairro || '',
      road: s.road || '',
      lat: typeof s.lat === 'number' ? s.lat : parseFloat(String(s.lat || '0')),
      lon: typeof s.lon === 'number' ? s.lon : parseFloat(String(s.lon || '0')),
      raw: s.raw || s,
    }));
  } catch (error: any) {
    console.error('Error fetching address suggestions:', error);
    return [];
  }
}

export async function lookupCoordsAction(storeSlug: string, lat: number, lon: number): Promise<ILookupResultResponse> {
  try {
    return await shippingService.lookupCoords({ storeSlug, lat, lon });
  } catch (error: any) {
    return {
      success: false,
      error: error?.response?.data?.error || error?.message || 'Erro ao buscar localização.',
    };
  }
}

export async function lookupSelectedAddressAction(
  storeSlug: string,
  address: string,
  lat: number,
  lon: number,
  bairro?: string
): Promise<ILookupResultResponse> {
  try {
    return await shippingService.lookupSelectedAddress({
      storeSlug,
      addressItem: { address, lat, lon, bairro },
    });
  } catch (error: any) {
    return {
      success: false,
      error: error?.response?.data?.error || error?.message || 'Erro ao consultar endereço selecionado.',
    };
  }
}
