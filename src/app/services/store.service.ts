import BaseService from "./base.service";
import { IStore, IUpdateStoreSettingsPayload, IDashboardStatsResponse } from "@/app/types";

export class StoreService extends BaseService {
    constructor() {
        super();
    }

    async getStores(): Promise<IStore[]> {
        return await this.get<IStore[]>("v1/stores");
    }

    async getStoreBySlug(slug: string): Promise<IStore> {
        return await this.get<IStore>(`v1/stores/${slug}`);
    }

    async getStoreByQrToken(token: string): Promise<IStore> {
        return await this.get<IStore>(`v1/stores/qr/${token}`);
    }

    async updateStoreSettings(storeId: string, payload: IUpdateStoreSettingsPayload): Promise<{ success: boolean }> {
        return await this.update<{ success: boolean }, IUpdateStoreSettingsPayload>(`v1/stores/${storeId}/settings`, payload);
    }

    async getDashboardStats(storeId: string): Promise<IDashboardStatsResponse> {
        return await this.get<IDashboardStatsResponse>(`v1/stores/${storeId}/dashboard-stats`);
    }
}
