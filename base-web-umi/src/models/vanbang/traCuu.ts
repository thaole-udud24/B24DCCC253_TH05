import { useState } from 'react';
import type { TraCuuParams, TraCuuResult } from '@/types/vanbang';
import { searchVanBang, increaseLookupCount } from '@/services/VanBang/traCuu';
import { validateTraCuuParams } from '@/pages/VanBang/shared/validators';

export default function useTraCuuModel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TraCuuResult | null>(null);

  const search = async (params: TraCuuParams) => {
    if (!validateTraCuuParams(params)) {
      throw new Error('Vui lòng nhập ít nhất 2 tham số tra cứu');
    }

    setLoading(true);
    try {
      const res = await searchVanBang(params);
      setResult(res);

      if (res?.quyetDinh?.id) {
        await increaseLookupCount(res.quyetDinh.id);
      }

      return res;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setResult(null);

  return {
    loading,
    result,
    search,
    reset,
  };
}