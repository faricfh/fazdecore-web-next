import { ApiResponse, HttpMethod } from "@/types/api";

interface RequestOptions<> {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: BodyInit;
  token?: string;
  cache?: RequestCache;
}

export async function httpClient<T>(
  url: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { method = "GET", headers = {}, body, token, cache } = options;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: cache,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status} - ${res.statusText} - ${errorText}`);
  }

  const json: ApiResponse<T> = await res.json();
  return json;
}
