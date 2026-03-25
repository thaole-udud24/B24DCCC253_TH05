import { request } from 'umi';
import { CLUB_API } from '../constant';
import type { IMemberParams } from '@/types/caulacbo/member';

export async function getMemberList(params: IMemberParams) {
  return request(CLUB_API.MEMBER, {
    method: 'GET',
    params,
  });
}

export async function transferMemberClub(memberIds: string[], newClubId: string) {
  return request(`${CLUB_API.MEMBER}/transfer-club`, {
    method: 'POST',
    data: { memberIds, newClubId },
  });
}