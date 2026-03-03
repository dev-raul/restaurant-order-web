export interface IPagination {
  page: number;
  perPage: number;
  totalPage: number;
  total: number;
}
export interface IPaginationData<T = any> {
  data: T[];
  pagination: IPagination;
}
