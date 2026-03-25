import { request } from 'umi';
import { CLUB_API } from '../constant';
import type { IClub, IClubParams } from '@/types/caulacbo/club';

export async function getClubList(params: IClubParams) {
  return request<{ data: IClub[]; total: number }>(CLUB_API.CLUB, {
    method: 'GET',
    params,
  });
}

export async function createClub(data: Partial<IClub>) {
  return request(CLUB_API.CLUB, {
    method: 'POST',
    data,
  });
}

export async function updateClub(id: string, data: Partial<IClub>) {
  return request(`${CLUB_API.CLUB}/${id}`, {
    method: 'PUT',
    data,
  });
}

export async function deleteClub(id: string) {
  return request(`${CLUB_API.CLUB}/${id}`, {
    method: 'DELETE',
  });
}

export async function getClubMembers(id: string) {
  return request(`${CLUB_API.CLUB}/${id}/members`, {
    method: 'GET',
  });
}