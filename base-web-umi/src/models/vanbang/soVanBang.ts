import { useCallback, useState } from 'react';
import type { SoVanBang, SoVanBangFilter, SoVanBangFormValues } from '@/types/vanbang';
import {
  getSoVanBangList,
  createSoVanBang,
  updateSoVanBang,
  deleteSoVanBang,
} from '@/services/VanBang/soVanBang';

export default function useSoVanBangModel() {
  const [list, setList] = useState<SoVanBang[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchList = useCallback(async (filters?: SoVanBangFilter) => {
    setLoading(true);
    try {
      const res = await getSoVanBangList(filters);
      setList(res.data || []);
      return res;
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: SoVanBangFormValues) => {
    const res = await createSoVanBang(payload);
    await fetchList();
    return res;
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: SoVanBangFormValues) => {
    const res = await updateSoVanBang(id, payload);
    await fetchList();
    return res;
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    const res = await deleteSoVanBang(id);
    await fetchList();
    return res;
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