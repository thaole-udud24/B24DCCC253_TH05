export interface IClub {
  id: string;
  avatar?: string;
  name: string;
  foundedDate: string;
  description: string;
  presidentName: string;
  isActive: boolean;
  memberCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface IClubParams {
  keyword?: string;
  isActive?: boolean;
  current?: number;
  pageSize?: number;
}