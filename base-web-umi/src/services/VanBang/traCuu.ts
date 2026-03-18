import type { TraCuuParams, TraCuuResult } from '@/types/vanbang';

export async function searchVanBang(
  params: TraCuuParams,
): Promise<TraCuuResult | null> {
  console.log('searchVanBang', params);
  return null;
}

export async function increaseLookupCount(
  quyetDinhId: string,
): Promise<boolean> {
  console.log('increaseLookupCount', quyetDinhId);
  return true;
}