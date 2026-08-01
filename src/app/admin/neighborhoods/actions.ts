'use server';

import { updateNeighborhoodAction, updateMultipleNeighborhoodsAction } from '@/app/actions/neighborhood-action';

export async function updateNeighborhood(id: string, data: any, storeSlug: string) {
  return await updateNeighborhoodAction(id, data, storeSlug);
}

export async function updateMultipleNeighborhoods(ids: string[], data: any, storeSlug: string) {
  return await updateMultipleNeighborhoodsAction(ids, data, storeSlug);
}
