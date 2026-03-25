import { ActionType, ApplicationStatus } from './enum';

export interface IApplicationHistory {
  id: string;
  applicationId: string;
  actionType: ActionType;
  actionBy: string;
  actionAt: string;
  fromStatus?: ApplicationStatus;
  toStatus?: ApplicationStatus;
  reason?: string;
  note?: string;
}