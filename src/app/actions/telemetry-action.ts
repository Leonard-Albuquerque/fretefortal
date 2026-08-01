"use server";

import useService from "../hooks/use-service";
import { ITelemetrySummaryResponse, ISearchEvent, IBusinessTelemetryMetric } from "@/app/types";

const { telemetryService } = useService();

export async function getTelemetrySummaryAction(): Promise<ITelemetrySummaryResponse | null> {
  try {
    return await telemetryService.getTelemetrySummary();
  } catch (error: any) {
    console.error("Error in getTelemetrySummaryAction:", error);
    return null;
  }
}

export async function getTelemetryLogsAction(limit = 50): Promise<ISearchEvent[]> {
  try {
    return await telemetryService.getTelemetryLogs(limit);
  } catch (error: any) {
    console.error("Error in getTelemetryLogsAction:", error);
    return [];
  }
}

export async function getBusinessesTelemetryAction(): Promise<IBusinessTelemetryMetric[]> {
  try {
    return await telemetryService.getBusinessesTelemetry();
  } catch (error: any) {
    console.error("Error in getBusinessesTelemetryAction:", error);
    return [];
  }
}
