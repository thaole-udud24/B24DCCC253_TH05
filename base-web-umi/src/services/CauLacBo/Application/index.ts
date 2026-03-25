import { request } from 'umi';
import { CLUB_API } from '../constant';
import type { IApplication, IApplicationParams } from '@/types/caulacbo/application';

export async function getApplicationList(params: IApplicationParams) {
  return request<{ data: IApplication[]; total: number }>(CLUB_API.APPLICATION, {
    method: 'GET',
    params,
  });
}

export async function createApplication(data: Partial<IApplication>) {
  return request(CLUB_API.APPLICATION, {
    method: 'POST',
    data,
  });
}

export async function updateApplication(id: string, data: Partial<IApplication>) {
  return request(`${CLUB_API.APPLICATION}/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteApplication(id: string) {
  return request(`${CLUB_API.APPLICATION}/${id}`, {
    method: 'DELETE',
  });
}

export async function approveApplication(id: string) {
  return request(`${CLUB_API.APPLICATION}/${id}/approve`, {
    method: 'POST',
  });
}

export async function rejectApplication(id: string, rejectReason: string) {
  return request(`${CLUB_API.APPLICATION}/${id}/reject`, {
    method: 'POST',
    data: { rejectReason },
  });
}

export async function batchApproveApplication(ids: string[]) {
  return request(`${CLUB_API.APPLICATION}/batch-approve`, {
    method: 'POST',
    data: { ids },
  });
}

export async function batchRejectApplication(ids: string[], rejectReason: string) {
  return request(`${CLUB_API.APPLICATION}/batch-reject`, {
    method: 'POST',
    data: { ids, rejectReason },
  });
}