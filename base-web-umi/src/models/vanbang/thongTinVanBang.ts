import { useCallback, useState } from 'react';
import {
  getList,
  createItem,
  deleteItem,
  searchVanBang,
} from '@/services/VanBang/thongTinVanBang';

export default function useThongTinVanBangModel() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getList();
      setList(data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (values: any, soVanBangId: string) => {
    await createItem(values, soVanBangId);
    await fetchList();
  }, [fetchList]);

  const remove = useCallback(async (id: string) => {
    await deleteItem(id);
    await fetchList();
  }, [fetchList]);

  const search = useCallback(async (params: any) => {
    return searchVanBang(params);
  }, []);

  return {
    list,
    loading,
    fetchList,
    create,
    remove,
    search,
  };
}