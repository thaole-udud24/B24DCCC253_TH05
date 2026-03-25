import { Gender } from './enum';

export interface IMember {
  id: string;
  applicationId?: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  address: string;
  talent: string;
  clubId: string;
  clubName?: string;
  approvedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IMemberParams {
  keyword?: string;
  clubId?: string;
  current?: number;
  pageSize?: number;
}