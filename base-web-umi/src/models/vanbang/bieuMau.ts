import { useCallback, useState } from 'react';
import {
  getFields,
  createField,
  deleteField,
} from '@/services/VanBang/bieuMau';

export default function useBieuMauModel() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getFields();
      setList(data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (values: any) => {
    await createField(values);
    await fetch();
  }, [fetch]);

  const remove = useCallback(async (id: string) => {
    await deleteField(id);
    await fetch();
  }, [fetch]);

  return {
    list,
    loading,
    fetch,
    create,
    remove,
  };
}