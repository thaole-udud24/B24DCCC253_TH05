import type { TraCuuParams } from '@/types/vanbang';
import { validateTraCuuParams } from '@/pages/VanBang/shared/validators';

export const canSearchVanBang = (params: TraCuuParams) => {
  return validateTraCuuParams(params);
};