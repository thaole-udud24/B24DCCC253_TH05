import type { OptionItem } from '@/types/common';
import type { SoVanBang, QuyetDinh } from '@/types/vanbang';

export const mapSoVanBangToOptions = (items: SoVanBang[]): OptionItem[] =>
  items.map((item) => ({
    label: item.tenSo,
    value: item.id,
  }));

export const mapQuyetDinhToOptions = (items: QuyetDinh[]): OptionItem[] =>
  items.map((item) => ({
    label: `${item.soQuyetDinh} - ${item.ngayBanHanh}`,
    value: item.id,
  }));