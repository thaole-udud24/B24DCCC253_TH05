import type { BaseEntity } from '@/types/common';

export type ExtraDataValue = string | number | string | null;

export type ExtraDataMap = Record<string, ExtraDataValue>;

export type ThongTinVanBang = BaseEntity & {
  soVanBangId: string;
  quyetDinhId: string;

  soVaoSo: number;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: string;

  extraData: ExtraDataMap;

  tenSoVanBang?: string;
  tenQuyetDinh?: string;
};

export type ThongTinVanBangFormValues = {
  quyetDinhId: string;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: string;
  extraData: ExtraDataMap;
};

export type ThongTinVanBangFilter = {
  quyetDinhId?: string;
  soHieuVanBang?: string;
  soVaoSo?: number;
  maSinhVien?: string;
  hoTen?: string;
};