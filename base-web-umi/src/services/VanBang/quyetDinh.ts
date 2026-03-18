import type { PaginationResult } from '@/types/common';
import type {
  QuyetDinh,
  QuyetDinhFilter,
  QuyetDinhFormValues,
} from '@/types/vanbang';

const STORAGE_KEY = 'TH4_QUYET_DINH';

function getStoredData(): QuyetDinh[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

function setStoredData(data: QuyetDinh[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function getQuyetDinhList(
  params?: QuyetDinhFilter,
): Promise<PaginationResult<QuyetDinh>> {
  let data = getStoredData();

  if (params?.soQuyetDinh) {
    data = data.filter((i) =>
      i.soQuyetDinh.toLowerCase().includes(params.soQuyetDinh!.toLowerCase()),
    );
  }

  if (params?.nam) {
    data = data.filter((i) =>
      i.ngayBanHanh?.startsWith(params.nam!.toString()),
    );
  }

  return {
    data,
    total: data.length,
    current: 1,
    pageSize: 10,
  };
}

export async function createQuyetDinh(
  payload: QuyetDinhFormValues,
): Promise<QuyetDinh> {
  const data = getStoredData();

  const newItem: QuyetDinh = {
    id: `${Date.now()}`,
    ...payload,
    tongLuotTraCuu: 0, // ✅ đúng field
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  data.unshift(newItem);
  setStoredData(data);

  return newItem;
}

export async function updateQuyetDinh(
  id: string,
  payload: QuyetDinhFormValues,
): Promise<QuyetDinh> {
  const data = getStoredData();

  const index = data.findIndex((i) => i.id === id);
  if (index === -1) throw new Error('Không tìm thấy quyết định');

  data[index] = {
    ...data[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };

  setStoredData(data);

  return data[index];
}

export async function deleteQuyetDinh(id: string): Promise<boolean> {
  const data = getStoredData();
  const newData = data.filter((i) => i.id !== id);
  setStoredData(newData);
  return true;
}

// 🔥 Tăng lượt tra cứu (fix đúng field)
export async function tangLuotTraCuu(quyetDinhId: string): Promise<void> {
  const data = getStoredData();

  const index = data.findIndex((i) => i.id === quyetDinhId);

  if (index !== -1) {
    data[index].tongLuotTraCuu =
      (data[index].tongLuotTraCuu || 0) + 1;
  }

  setStoredData(data);
}