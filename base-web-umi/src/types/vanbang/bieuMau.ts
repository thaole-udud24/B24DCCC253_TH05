import type { BaseEntity } from '@/types/common';

export type FieldDataType = 'STRING' | 'NUMBER' | 'DATE';

export type BieuMauField = BaseEntity & {
  code: string;
  label: string;
  dataType: FieldDataType;
  required: boolean;
  order: number;
  isActive: boolean;
};

export type BieuMauFieldFormValues = {
  code: string;
  label: string;
  dataType: FieldDataType;
  required: boolean;
  order: number;
  isActive: boolean;
};