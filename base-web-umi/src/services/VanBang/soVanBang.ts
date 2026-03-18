import type { PaginationResult } from '@/types/common';
import type {
  SoVanBang,
  SoVanBangFilter,
  SoVanBangFormValues,
} from '@/types/vanbang';

const STORAGE_KEY = 'TH4_SO_VAN_BANG';

const mockInitialData: SoVanBang[] = [
  {
    id: '1',
    nam: 2026,
    tenSo: 'Sổ văn bằng năm 2026',
    moTa: 'Sổ quản lý văn bằng tốt nghiệp năm 2026',
    soVaoSoHienTai: 7,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    nam: 2025,
    tenSo: 'Sổ văn bằng năm 2025',
    moTa: 'Sổ quản lý văn bằng tốt nghiệp năm 2025',
    soVaoSoHienTai: 1043,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function getStoredData(): SoVanBang[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockInitialData));
    return mockInitialData;
  }

  try {
    return JSON.parse(raw) as SoVanBang[];
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockInitialData));
    return mockInitialData;
  }
}

function setStoredData(data: SoVanBang[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function sortByYearDesc(data: SoVanBang[]) {
  return [...data].sort((a, b) => b.nam - a.nam || a.tenSo.localeCompare(b.tenSo));
}

export async function getSoVanBangList(
  params?: SoVanBangFilter,
): Promise<PaginationResult<SoVanBang>> {
  let data = getStoredData();

  if (params?.nam) {
    data = data.filter((item) => item.nam === Number(params.nam));
  }

  if (params?.tenSo?.trim()) {
    const keyword = params.tenSo.trim().toLowerCase();
    data = data.filter((item) => item.tenSo.toLowerCase().includes(keyword));
  }

  data = sortByYearDesc(data);

  return {
    data,
    total: data.length,
    current: 1,
    pageSize: 10,
  };
}

export async function createSoVanBang(
  payload: SoVanBangFormValues,
): Promise<SoVanBang> {
  const data = getStoredData();

  const isDuplicateYear = data.some((item) => item.nam === Number(payload.nam));
  if (isDuplicateYear) {
    throw new Error(`Đã tồn tại sổ văn bằng cho năm ${payload.nam}`);
  }

  const newItem: SoVanBang = {
    id: `${Date.now()}`,
    nam: Number(payload.nam),
    tenSo: payload.tenSo.trim(),
    moTa: payload.moTa?.trim() || '',
    soVaoSoHienTai: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const nextData = sortByYearDesc([newItem, ...data]);
  setStoredData(nextData);

  return newItem;
}

export async function updateSoVanBang(
  id: string,
  payload: SoVanBangFormValues,
): Promise<SoVanBang> {
  const data = getStoredData();
  const index = data.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new Error('Không tìm thấy sổ văn bằng');
  }

  const isDuplicateYear = data.some(
    (item) => item.id !== id && item.nam === Number(payload.nam),
  );
  if (isDuplicateYear) {
    throw new Error(`Đã tồn tại sổ văn bằng cho năm ${payload.nam}`);
  }

  const oldItem = data[index];
  const updatedItem: SoVanBang = {
    ...oldItem,
    nam: Number(payload.nam),
    tenSo: payload.tenSo.trim(),
    moTa: payload.moTa?.trim() || '',
    updatedAt: new Date().toISOString(),
  };

  data[index] = updatedItem;
  setStoredData(sortByYearDesc(data));

  return updatedItem;
}

export async function deleteSoVanBang(id: string): Promise<boolean> {
  const data = getStoredData();
  const nextData = data.filter((item) => item.id !== id);

  if (nextData.length === data.length) {
    throw new Error('Không tìm thấy sổ văn bằng để xóa');
  }

  setStoredData(nextData);
  return true;
}