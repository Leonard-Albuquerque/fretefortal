"use server";

import useService from "../hooks/use-service";
import { ILineOfBusiness, IBaseNeighborhood } from "@/app/types";

const { commonService } = useService();

export async function getLinesOfBusinessAction(): Promise<ILineOfBusiness[]> {
  try {
    return await commonService.getLinesOfBusiness();
  } catch (error: any) {
    console.error("Error in getLinesOfBusinessAction:", error);
    return [];
  }
}

export async function getBaseNeighborhoodByNameAction(name: string): Promise<IBaseNeighborhood | null> {
  try {
    return await commonService.getBaseNeighborhoodByName(name);
  } catch (error: any) {
    console.error("Error in getBaseNeighborhoodByNameAction:", error);
    return null;
  }
}
