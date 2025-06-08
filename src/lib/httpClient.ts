import { ApiResponse, HttpMethod } from "@/types/api";

interface RequestOptions<> {
  method?: HttpMethod;
  headers?: Record<string, string>;
  body?: BodyInit;
  token?: string;
}

export async function httpClient<T>(
  url: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", headers = {}, body, token } = options;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status} - ${res.statusText} - ${errorText}`);
  }

  const json: ApiResponse<T> = await res.json();
  return json.data as T;
}
