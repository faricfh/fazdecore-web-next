export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  meta? : Meta;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface Link {
  first?: string;
  last?: string;
  prev?: string;
  next?: string;
}

export interface MetaLink {
  url?: string;
  label?: string;
  active?: boolean;
}

export interface Meta {
  current_page?: number;
  from?: number;
  last_page?: number;
  links?: MetaLink[];
  path?: string;
  per_page?: number;
  to?: number;
  total?: number;
}