import { useState } from 'react';
import type { IClub } from '@/types/caulacbo/club';

export default function useClubModel() {
  const [list, setList] = useState<IClub[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const [params, setParams] = useState({
    current: 1,
    pageSize: 10,
  });

  // ================= INIT FAKE DATA =================
  const initData: IClub[] = [
    {
      id: '1',
      name: 'CLB IT',
      avatar: '',
      foundedDate: '2020-01-01',
      presidentName: 'Nguyễn Văn A',
      description: 'CLB công nghệ thông tin',
      isActive: true,
      memberCount: 50,
    },
    {
      id: '2',
      name: 'CLB Media',
      avatar: '',
      foundedDate: '2021-05-10',
      presidentName: 'Trần Thị B',
      description: 'CLB truyền thông và thiết kế',
      isActive: true,
      memberCount: 35,
    },
    {
      id: '3',
      name: 'CLB Âm nhạc',
      avatar: '',
      foundedDate: '2019-03-15',
      presidentName: 'Lê Văn C',
      description: 'CLB dành cho người yêu âm nhạc',
      isActive: false,
      memberCount: 20,
    },
  ];

  // ================= FETCH =================
  const fetchList = async (nextParams?: any) => {
    const finalParams = { ...params, ...nextParams };
    setLoading(true);

    await new Promise((res) => setTimeout(res, 300));

    setList((prev) => (prev.length ? prev : initData));
    setTotal((prev) => (prev ? prev : initData.length));
    setParams(finalParams);

    setLoading(false);
  };

  // ================= CREATE =================
  const createClub = async (data: Partial<IClub>) => {
    const newClub: IClub = {
      id: Date.now().toString(),
      name: data.name || '',
      avatar: '',
      foundedDate: data.foundedDate || '',
      presidentName: data.presidentName || '',
      description: data.description || '',
      isActive: true,
      memberCount: 0,
    };

    setList((prev) => [newClub, ...prev]);
    setTotal((prev) => prev + 1);
  };

  // ================= UPDATE =================
  const updateClub = async (id: string, data: Partial<IClub>) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...data } : item
      )
    );
  };

  // ================= DELETE =================
  const deleteClub = async (id: string) => {
    setList((prev) => prev.filter((item) => item.id !== id));
    setTotal((prev) => prev - 1);
  };

  return {
    list,
    total,
    loading,
    params,

    fetchList,
    createClub,
    updateClub,
    deleteClub,
  };
}