export interface ILookupCepPayload {
  storeSlug: string;
  cep: string;
}

export interface ILookupAddressPayload {
  storeSlug: string;
  address: string;
}

export interface ILookupCoordsPayload {
  storeSlug: string;
  lat: number;
  lon: number;
}

export interface IAddressItemPayload {
  address: string;
  lat: number;
  lon: number;
  bairro?: string;
}

export interface ILookupSelectedAddressPayload {
  storeSlug: string;
  addressItem: IAddressItemPayload;
}

export interface ILookupResultResponse {
  success: boolean;
  bairro?: string;
  street?: string;
  deliveryEnabled?: boolean;
  fee?: number;
  deliveryTime?: string;
  minimumOrder?: number | null;
  freeDeliveryThreshold?: number | null;
  notes?: string | null;
  storeAddress?: string;
  storeWhatsapp?: string;
  pickupEnabled?: boolean;
  error?: string;
}

export interface IAddressSuggestionItem {
  display_name: string;
  bairro?: string;
  road?: string;
  lat: number;
  lon: number;
  raw?: any;
}
