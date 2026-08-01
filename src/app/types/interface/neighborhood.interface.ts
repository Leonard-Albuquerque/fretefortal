export interface IBaseNeighborhood {
  id: string;
  name: string;
  officialName: string;
  zone?: string | null;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface INeighborhood {
  id: string;
  storeId?: string;
  baseNeighborhoodId?: string;
  name: string;
  officialName: string;
  deliveryEnabled: boolean;
  fee: number;
  deliveryTime: string;
  minimumOrder?: number | null;
  freeDeliveryThreshold?: number | null;
  notes?: string | null;
  baseNeighborhood?: IBaseNeighborhood;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface IUpdateNeighborhoodPayload {
  deliveryEnabled: boolean;
  fee: number;
  deliveryTime?: string;
  minimumOrder?: number | null;
  freeDeliveryThreshold?: number | null;
  notes?: string | null;
}

export interface IBulkUpdateNeighborhoodsPayload {
  ids: string[];
  data: Partial<IUpdateNeighborhoodPayload>;
}
