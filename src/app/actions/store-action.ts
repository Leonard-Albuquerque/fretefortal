"use server";

import useService from "../hooks/use-service";
import { revalidatePath } from "next/cache";
import { IStore, IDashboardStatsResponse, IOperatingHourDay, IPickupPoint } from "@/app/types";

const { storeService } = useService();

export async function getStoresAction(): Promise<IStore[]> {
  try {
    return await storeService.getStores();
  } catch (error: any) {
    console.error("Error in getStoresAction:", error);
    return [];
  }
}

export async function getStoreBySlugAction(slug: string): Promise<IStore | null> {
  try {
    return await storeService.getStoreBySlug(slug);
  } catch (error: any) {
    console.error("Error in getStoreBySlugAction:", error);
    return null;
  }
}

export async function getStoreByQrTokenAction(token: string): Promise<IStore | null> {
  try {
    return await storeService.getStoreByQrToken(token);
  } catch (error: any) {
    console.error("Error in getStoreByQrTokenAction:", error);
    return null;
  }
}

export async function updateStoreSettingsAction(formData: FormData, storeSlug: string): Promise<{ success: boolean }> {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const whatsapp = formData.get("whatsapp") as string;
  const address = formData.get("address") as string;
  const pickupEnabled = formData.get("pickupEnabled") === "true";

  const logoUrl = formData.get("logoUrl") as string;
  const bannerUrl = formData.get("bannerUrl") as string;
  const description = formData.get("description") as string;
  const instagram = formData.get("instagram") as string;
  const catalogUrl = formData.get("catalogUrl") as string;
  const websiteUrl = formData.get("websiteUrl") as string;

  const deliveryTimeDefault = formData.get("deliveryTimeDefault") as string;
  const deliveryAvailableMsg = formData.get("deliveryAvailableMsg") as string;
  const deliveryUnavailableMsg = formData.get("deliveryUnavailableMsg") as string;
  const sameDayCutoff = formData.get("sameDayCutoff") as string;
  const cutoffMessage = formData.get("cutoffMessage") as string;

  const rawLineOfBusiness = formData.get("lineOfBusiness") as string | null;
  const rawCustomLineOfBusiness = formData.get("customLineOfBusiness") as string | null;

  const operatingHoursJsonStr = formData.get("operatingHoursJson") as string;
  const pickupPointsJsonStr = formData.get("pickupPoints") as string;

  if (!id) {
    throw new Error("Store ID is required");
  }

  let operatingHoursJson: IOperatingHourDay[] | null = null;
  if (operatingHoursJsonStr) {
    try {
      operatingHoursJson = JSON.parse(operatingHoursJsonStr);
    } catch (e) {
      console.error("Error parsing operatingHoursJson:", e);
    }
  }

  let pickupPointsInput: Partial<IPickupPoint>[] = [];
  if (pickupPointsJsonStr) {
    try {
      pickupPointsInput = JSON.parse(pickupPointsJsonStr);
    } catch (e) {
      console.error("Error parsing pickupPoints:", e);
    }
  }

  const payload = {
    name: name || "Minha Loja",
    whatsapp: whatsapp || "5585999999999",
    address: address || "Endereço da Loja, Fortaleza - CE",
    pickupEnabled,
    logoUrl: logoUrl || null,
    bannerUrl: bannerUrl || null,
    description: description || null,
    instagram: instagram || null,
    catalogUrl: catalogUrl || null,
    websiteUrl: websiteUrl || null,
    deliveryTimeDefault: deliveryTimeDefault || "2 horas",
    deliveryAvailableMsg: deliveryAvailableMsg || null,
    deliveryUnavailableMsg: deliveryUnavailableMsg || null,
    sameDayCutoff: sameDayCutoff || null,
    cutoffMessage: cutoffMessage || null,
    lineOfBusiness: rawLineOfBusiness,
    customLineOfBusiness: rawCustomLineOfBusiness,
    operatingHoursJson,
    pickupPoints: pickupPointsInput,
  };

  await storeService.updateStoreSettings(id, payload);

  revalidatePath(`/${storeSlug}/admin`);
  revalidatePath(`/${storeSlug}/admin/settings`);
  revalidatePath(`/${storeSlug}`);
  return { success: true };
}

export async function getDashboardStatsAction(storeId: string): Promise<IDashboardStatsResponse | null> {
  try {
    return await storeService.getDashboardStats(storeId);
  } catch (error: any) {
    console.error("Error in getDashboardStatsAction:", error);
    return null;
  }
}
