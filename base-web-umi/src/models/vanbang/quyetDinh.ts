import { useCallback, useState } from 'react';
import {
  getQuyetDinhList,
  createQuyetDinh,
  updateQuyetDinh,
  deleteQuyetDinh,
} from '@/services/VanBang/quyetDinh';
import type {
  QuyetDinh,
  QuyetDinhFilter,
  QuyetDinhFormValues,
} from '@/types/vanbang';

export default function useQuyetDinhModel() {
  const [list, setList] = useState<QuyetDinh[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchList = useCallback(async (filters?: QuyetDinhFilter) => {
    setLoading(true);
    try {
      const res = await getQuyetDinhList(filters);
      setList(res.data || []);
      return res;
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: QuyetDinhFormValues) => {
    await createQuyetDinh(payload);
    await fetchList();
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: QuyetDinhFormValues) => {
    await updateQuyetDinh(id, payload);
    await fetchList();
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    await deleteQuyetDinh(id);
    await fetchList();
  }, [fetchList]);

  return {
    list,
    loading,
    fetchList,
    createItem,
    updateItem,
    deleteItem,
  };
}