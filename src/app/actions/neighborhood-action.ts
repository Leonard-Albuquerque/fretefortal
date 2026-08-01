"use server";

import useService from "../hooks/use-service";
import { revalidatePath } from "next/cache";
import { INeighborhood, IUpdateNeighborhoodPayload } from "@/app/types";

const { neighborhoodService } = useService();

export async function getStoreNeighborhoodsAction(storeId: string): Promise<INeighborhood[]> {
  try {
    return await neighborhoodService.getStoreNeighborhoods(storeId);
  } catch (error: any) {
    console.error("Error in getStoreNeighborhoodsAction:", error);
    return [];
  }
}

export async function updateNeighborhoodAction(id: string, data: IUpdateNeighborhoodPayload, storeSlug: string): Promise<{ success: boolean }> {
  if (!id) {
    throw new Error("Neighborhood ID is required");
  }

  await neighborhoodService.updateNeighborhood(id, {
    deliveryEnabled: data.deliveryEnabled,
    fee: data.fee,
    deliveryTime: data.deliveryTime || "24h",
    minimumOrder: data.minimumOrder,
    freeDeliveryThreshold: data.freeDeliveryThreshold,
    notes: data.notes,
  });

  revalidatePath(`/${storeSlug}/admin`);
  revalidatePath(`/${storeSlug}/admin/neighborhoods`);
  revalidatePath(`/${storeSlug}`);
  return { success: true };
}

export async function updateMultipleNeighborhoodsAction(ids: string[], data: Partial<IUpdateNeighborhoodPayload>, storeSlug: string): Promise<{ success: boolean }> {
  if (!ids || ids.length === 0) {
    throw new Error("At least one Neighborhood ID is required");
  }

  await neighborhoodService.bulkUpdateNeighborhoods({
    ids,
    data,
  });

  revalidatePath(`/${storeSlug}/admin`);
  revalidatePath(`/${storeSlug}/admin/neighborhoods`);
  revalidatePath(`/${storeSlug}`);
  return { success: true };
}
