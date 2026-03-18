import type { ThongTinVanBang } from './thongTinVanBang';
import type { QuyetDinh } from './quyetDinh';

export type TraCuuParams = {
  soHieuVanBang?: string;
  soVaoSo?: number;
  maSinhVien?: string;
  hoTen?: string;
  ngaySinh?: string;
};

export type TraCuuResult = {
  vanBang: ThongTinVanBang;
  quyetDinh: QuyetDinh | null;
};