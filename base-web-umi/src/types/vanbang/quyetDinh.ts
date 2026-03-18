import type { BaseEntity } from '@/types/common';

export type QuyetDinh = BaseEntity & {
  soQuyetDinh: string;
  ngayBanHanh: string;
  trichYeu: string;
  soVanBangId: string;
  soVanBangTen?: string;
  tongSoVanBang?: number;
  tongLuotTraCuu?: number;
};

export type QuyetDinhFormValues = {
  soQuyetDinh: string;
  ngayBanHanh: string;
  trichYeu: string;
  soVanBangId: string;
};

export type QuyetDinhFilter = {
  soQuyetDinh?: string;
  nam?: number;
  soVanBangId?: string;
};