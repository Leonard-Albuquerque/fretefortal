'use server';

import { updateStoreSettingsAction } from '@/app/actions/store-action';

export async function updateStoreSettings(formData: FormData, storeSlug: string) {
  return await updateStoreSettingsAction(formData, storeSlug);
}
