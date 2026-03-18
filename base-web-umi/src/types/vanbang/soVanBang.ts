import type { BaseEntity } from '@/types/common';

export type SoVanBang = BaseEntity & {
  nam: number;
  tenSo: string;
  moTa?: string;
  soVaoSoHienTai: number;
};

export type SoVanBangFormValues = {
  nam: number;
  tenSo: string;
  moTa?: string;
};

export type SoVanBangFilter = {
  nam?: number;
  tenSo?: string;
};