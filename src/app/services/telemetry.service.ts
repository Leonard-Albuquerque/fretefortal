import BaseService from "./base.service";
import {
    ISearchEvent,
    ITelemetrySummaryResponse,
    IBusinessTelemetryMetric,
} from "@/app/types";

export class TelemetryService extends BaseService {
    constructor() {
        super();
    }

    async logSearchEvent(payload: Partial<ISearchEvent>): Promise<{ success: boolean }> {
        return await this.post<{ success: boolean }, Partial<ISearchEvent>>("v1/telemetry/search-events", payload);
    }

    async getTelemetrySummary(): Promise<ITelemetrySummaryResponse> {
        return await this.get<ITelemetrySummaryResponse>("v1/telemetry/summary");
    }

    async getBusinessesTelemetry(): Promise<IBusinessTelemetryMetric[]> {
        return await this.get<IBusinessTelemetryMetric[]>("v1/telemetry/businesses");
    }

    async getTelemetryLogs(limit = 50): Promise<ISearchEvent[]> {
        return await this.get<ISearchEvent[]>("v1/telemetry/logs", { limit });
    }
}
