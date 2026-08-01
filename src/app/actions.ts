'use server';

import {
  lookupCepAction,
  lookupAddressAction,
  searchAddressSuggestionsAction,
  lookupCoordsAction,
  lookupSelectedAddressAction,
  LookupResult,
  AddressSuggestion,
} from './actions/shipping-action';

export type { LookupResult, AddressSuggestion };

export async function lookupCep(storeSlug: string, rawCep: string) {
  return await lookupCepAction(storeSlug, rawCep);
}

export async function lookupAddress(storeSlug: string, rawAddress: string) {
  return await lookupAddressAction(storeSlug, rawAddress);
}

export async function searchAddressSuggestions(query: string) {
  return await searchAddressSuggestionsAction(query);
}

export async function lookupCoords(storeSlug: string, lat: number, lon: number) {
  return await lookupCoordsAction(storeSlug, lat, lon);
}

export async function lookupSelectedAddress(
  storeSlug: string,
  address: string,
  lat: number,
  lon: number,
  bairro?: string
) {
  return await lookupSelectedAddressAction(storeSlug, address, lat, lon, bairro);
}
