import BaseService from "./base.service";
import {
    INeighborhood,
    IUpdateNeighborhoodPayload,
    IBulkUpdateNeighborhoodsPayload,
} from "@/app/types";

export class NeighborhoodService extends BaseService {
    constructor() {
        super();
    }

    async getStoreNeighborhoods(storeId: string): Promise<INeighborhood[]> {
        return await this.get<INeighborhood[]>(`v1/stores/${storeId}/neighborhoods`);
    }

    async updateNeighborhood(id: string, payload: IUpdateNeighborhoodPayload): Promise<{ success: boolean }> {
        return await this.patch<{ success: boolean }, IUpdateNeighborhoodPayload>(`v1/neighborhoods/${id}`, payload);
    }

    async bulkUpdateNeighborhoods(payload: IBulkUpdateNeighborhoodsPayload): Promise<{ success: boolean }> {
        return await this.patch<{ success: boolean }, IBulkUpdateNeighborhoodsPayload>("v1/neighborhoods/bulk", payload);
    }
}
