import { useState } from 'react';
import type { IApplication } from '@/types/caulacbo/application';
import { ApplicationStatus } from '@/types/caulacbo/enum';

export default function useApplicationModel() {
  const [list, setList] = useState<IApplication[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [total, setTotal] = useState(0);
  const [histories, setHistories] = useState<any[]>([]);

  const [params, setParams] = useState({
    current: 1,
    pageSize: 10,
  });

  // ================= MOCK DATA =================
  const mockData: IApplication[] = [
    {
      id: '1',
      fullName: 'Nguyễn Văn A',
      email: 'a@gmail.com',
      phone: '0123456789',
      gender: 'MALE' as any,
      address: 'Hà Nội',
      talent: 'Code',
      clubId: 'clb1',
      clubName: 'CLB IT',
      reason: 'Muốn học hỏi',
      status: ApplicationStatus.PENDING,
    },
    {
      id: '2',
      fullName: 'Trần Thị B',
      email: 'b@gmail.com',
      phone: '0987654321',
      gender: 'FEMALE' as any,
      address: 'HCM',
      talent: 'Design',
      clubId: 'clb2',
      clubName: 'CLB Media',
      reason: 'Đam mê sáng tạo',
      status: ApplicationStatus.APPROVED,
    },
  ];

  // ================= API FAKE =================
  const fetchList = async (p?: any) => {
    setLoading(true);
    setParams({ ...params, ...p });

    setTimeout(() => {
      setList(mockData);
      setTotal(mockData.length);
      setLoading(false);
    }, 300);
  };

  const createApplication = async (data: Partial<IApplication>) => {
    console.log('create', data);
  };

  const updateApplication = async (id: string, data: Partial<IApplication>) => {
    console.log('update', id, data);
  };

  const deleteApplication = async (id: string) => {
    console.log('delete', id);
  };

  const approveApplication = async (id: string) => {
    console.log('approve', id);
  };

  const rejectApplication = async (id: string, reason: string) => {
    console.log('reject', id, reason);
  };

  const batchApproveApplication = async (ids: string[]) => {
    console.log('batch approve', ids);
  };

  const batchRejectApplication = async (ids: string[], reason: string) => {
    console.log('batch reject', ids, reason);
  };

  const fetchHistories = async (id: string) => {
    setHistories([
      { action: 'CREATE', time: '2025-01-01' },
      { action: 'APPROVE', time: '2025-01-02' },
    ]);
  };

  return {
    list,
    loading,
    total,
    params,
    selectedRowKeys,
    histories,

    setSelectedRowKeys,

    fetchList,
    createApplication,
    updateApplication,
    deleteApplication,
    approveApplication,
    rejectApplication,
    batchApproveApplication,
    batchRejectApplication,
    fetchHistories,
  };
}