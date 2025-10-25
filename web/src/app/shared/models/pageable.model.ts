export type Pageable = {
  page?: number;
  size?: number;
  sort?: string[];
};

export type Filtereable<T> = Pageable & Partial<T>;

export type Page<T extends object> = {
  content: T[];
  number: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
