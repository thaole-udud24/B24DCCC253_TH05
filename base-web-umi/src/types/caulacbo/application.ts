import { ApplicationStatus, Gender, ActionType } from './enum';

// ✅ export lại để model import cho gọn
export { ApplicationStatus, Gender, ActionType };

export interface IApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  address: string;
  talent: string;
  clubId: string;
  clubName?: string;
  reason: string;
  status: ApplicationStatus;
  rejectReason?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
}

// 👉 nếu bạn có history (nên có luôn)
export interface IApplicationHistory {
  time: string;
  action: ActionType;
  note?: string;
}

export interface IApplicationParams {
  keyword?: string;
  clubId?: string;
  status?: ApplicationStatus;
  current?: number;
  pageSize?: number;
}