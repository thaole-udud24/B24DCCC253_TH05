import { request } from 'umi';
import { CLUB_API } from '../constant';

export async function getReportSummary() {
  return request(`${CLUB_API.REPORT}/summary`, {
    method: 'GET',
  });
}

export async function getApplicationStatisticByClub() {
  return request(`${CLUB_API.REPORT}/applications-by-club`, {
    method: 'GET',
  });
}

export async function exportMembersByClub(clubId: string) {
  return request(`${CLUB_API.REPORT}/export-members`, {
    method: 'GET',
    params: { clubId },
  });
}