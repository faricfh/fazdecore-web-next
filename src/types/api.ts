export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";