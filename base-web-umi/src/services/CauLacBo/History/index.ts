import { request } from 'umi';
import { CLUB_API } from '../constant';

export async function getApplicationHistories(applicationId: string) {
  return request(`${CLUB_API.APPLICATION}/${applicationId}/histories`, {
    method: 'GET',
  });
}