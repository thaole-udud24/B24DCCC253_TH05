import { useState } from 'react';
import type { IMember, IMemberParams } from '@/types/caulacbo/member';
import { getMemberList, transferMemberClub } from '@/services/CauLacBo/Member';

export default function useMemberModel() {
  const [list, setList] = useState<IMember[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [params, setParams] = useState<IMemberParams>({ current: 1, pageSize: 10 });

  const fetchList = async (nextParams?: IMemberParams) => {
    const finalParams = { ...params, ...nextParams };
    setLoading(true);
    try {
      const res = await getMemberList(finalParams);
      setList(res?.data || []);
      setTotal(res?.total || 0);
      setParams(finalParams);
    } finally {
      setLoading(false);
    }
  };

  return {
    list,
    total,
    loading,
    params,
    selectedRowKeys,
    setSelectedRowKeys,
    fetchList,
    transferMemberClub,
  };
}