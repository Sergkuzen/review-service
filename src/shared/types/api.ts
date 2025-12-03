export interface HttpGetParams {
  page?: number;
  perPage?: number;
  orderByColumn?: 'asc' | 'desc';
  orderByDirection?: string;
  limit?: string | number;
}
export type PaginatedResponse<T> = {
  data: T;
  meta: {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    firstPage: number;
    firstPageUrl: string | null;
    lastPageUrl: string | null;
    nextPageUrl: string | null;
    previousPageUrl: string | null;
  };
};