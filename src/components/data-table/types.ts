import { ReactNode } from "react";

export type SimpleColumn<T> = {
  key: keyof T | string;
  header: ReactNode;
  className?: string;
  sortable?: boolean;
  sortKey?: string; // query param key for sorting
  render?: (row: T) => ReactNode;
};

export type ServerTableQueryKeys = {
  page?: string; // default: "page"
  perPage?: string; // default: "perPage"
  search?: string; // default: "q"
  sort?: string; // default: "sort"
  order?: string; // default: "order"
};

