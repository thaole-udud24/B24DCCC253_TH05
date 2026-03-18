export type Nullable<T> = T | null;

export type BaseEntity = {
  id: string;
  createdAt?: string;
  updatedAt?: string;
};

export type PaginationParams = {
  current?: number;
  pageSize?: number;
};

export type PaginationResult<T> = {
  data: T[];
  total: number;
  current: number;
  pageSize: number;
};

export type OptionItem = {
  label: string;
  value: string | number;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type QueryParams<TFilter = Record<string, any>> = PaginationParams & {
  keyword?: string;
  filters?: TFilter;
};