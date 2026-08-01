export interface IPickupPoint {
  id: string;
  storeId?: string;
  name?: string | null;
  address: string;
  latitude?: number | null;
  longitude?: number | null;
  instructions?: string | null;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface IOperatingHourDay {
  day: number;
  label: string;
  open: boolean;
  openTime: string;
  closeTime: string;
}

export interface IStore {
  id: string;
  slug: string;
  name: string;
  whatsapp: string;
  address: string;
  operatingHours: string;
  operatingHoursJson?: IOperatingHourDay[] | null;
  pickupEnabled: boolean;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  description?: string | null;
  instagram?: string | null;
  catalogUrl?: string | null;
  websiteUrl?: string | null;
  deliveryTimeDefault?: string | null;
  deliveryAvailableMsg?: string | null;
  deliveryUnavailableMsg?: string | null;
  sameDayCutoff?: string | null;
  cutoffMessage?: string | null;
  lineOfBusiness?: string | null;
  customLineOfBusiness?: string | null;
  qrToken?: string;
  hasDelivery?: boolean;
  pickupPointsCount?: number;
  pickupPoints?: IPickupPoint[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface IUpdateStoreSettingsPayload {
  name: string;
  whatsapp: string;
  address: string;
  pickupEnabled: boolean;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  description?: string | null;
  instagram?: string | null;
  catalogUrl?: string | null;
  websiteUrl?: string | null;
  deliveryTimeDefault?: string | null;
  deliveryAvailableMsg?: string | null;
  deliveryUnavailableMsg?: string | null;
  sameDayCutoff?: string | null;
  cutoffMessage?: string | null;
  lineOfBusiness?: string | null;
  customLineOfBusiness?: string | null;
  operatingHoursJson?: IOperatingHourDay[] | null;
  pickupPoints?: Partial<IPickupPoint>[];
}

export interface IDashboardStatsResponse {
  activeCount: number;
  inactiveCount: number;
  avgFee: number;
  lastUpdated?: Date | string | null;
}
