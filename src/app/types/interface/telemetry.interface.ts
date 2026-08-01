import { IStore } from "./store.interface";

export interface ISearchEvent {
  id: string;
  storeId: string;
  eventType: string;
  searchType: string;
  searchedValue: string;
  searchedNeighborhood?: string | null;
  matchedNeighborhoodId?: string | null;
  deliveryAvailable: boolean;
  deliveryPrice: number;
  responseTimeMs: number;
  sessionId: string;
  ipHash: string;
  userAgent: string;
  createdAt: Date | string;
  store?: Partial<IStore>;
}

export interface ITelemetryTopNeighborhood {
  name: string;
  count: number;
  percentage: number;
}

export interface ITelemetryStoreShare {
  name: string;
  slug: string;
  count: number;
  percentage: number;
}

export interface ITelemetrySummaryResponse {
  totalSearches: number;
  uniqueVisitors: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  avgResponseTime: number;
  cepSearches: number;
  addressSearches: number;
  locationSearches: number;
  topNeighborhoods: ITelemetryTopNeighborhood[];
  storeShare: ITelemetryStoreShare[];
}

export interface IBusinessTelemetryMetric {
  store: IStore;
  totalSearches: number;
  uniqueVisitors: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  avgResponseTime: number;
  successRate: number;
  topNeighborhoods: ITelemetryTopNeighborhood[];
  businessLineLabel: string;
}
