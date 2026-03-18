import type { ThongTinVanBang, ThongTinVanBangFormValues } from '@/types/vanbang';

const KEY = 'TH4_VAN_BANG';

function getData(): ThongTinVanBang[] {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

function setData(data: ThongTinVanBang[]) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export async function getList() {
  return getData();
}

export async function createItem(
  payload: ThongTinVanBangFormValues,
  soVanBangId: string,
): Promise<ThongTinVanBang> {
  const data = getData();

  // 🔥 auto tăng số vào sổ theo sổ văn bằng
  const sameSo = data.filter((i) => i.soVanBangId === soVanBangId);
  const nextSo = sameSo.length + 1;

  const newItem: ThongTinVanBang = {
    id: `${Date.now()}`,
    ...payload,
    soVanBangId,
    soVaoSo: nextSo,
  };

  data.unshift(newItem);
  setData(data);

  return newItem;
}

export async function deleteItem(id: string) {
  const data = getData().filter((i) => i.id !== id);
  setData(data);
}

export async function searchVanBang(params: any) {
  let data = getData();

  if (params.soHieuVanBang) {
    data = data.filter((i) =>
      i.soHieuVanBang.includes(params.soHieuVanBang),
    );
  }

  if (params.maSinhVien) {
    data = data.filter((i) =>
      i.maSinhVien.includes(params.maSinhVien),
    );
  }

  if (params.hoTen) {
    data = data.filter((i) =>
      i.hoTen.toLowerCase().includes(params.hoTen.toLowerCase()),
    );
  }

  if (params.ngaySinh) {
    data = data.filter((i) => i.ngaySinh === params.ngaySinh);
  }

  return data;
}