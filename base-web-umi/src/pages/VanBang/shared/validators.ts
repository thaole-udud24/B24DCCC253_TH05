import type { TraCuuParams } from '@/types/vanbang';
import { TRA_CUU_MIN_PARAMS } from './constants';

export const countFilledSearchParams = (params: TraCuuParams) => {
  return Object.values(params).filter((value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim() !== '';
    return true;
  }).length;
};

export const validateTraCuuParams = (params: TraCuuParams) => {
  return countFilledSearchParams(params) >= TRA_CUU_MIN_PARAMS;
};