import api from '@/lib/axios';
import { ApiResponse } from '@/types/api';
import { AxiosRequestConfig } from 'axios';

export async function get<T>(url: string, config: AxiosRequestConfig = {}) {
  const res = await api.get<ApiResponse<T>>(url, config);
  return res.data;
}

export async function post<T>(url: string, data?: unknown, config: AxiosRequestConfig = {}) {
  const res = await api.post<ApiResponse<T>>(url, data, config);
  return res.data;
}

export async function put<T>(url: string, data?: unknown, config: AxiosRequestConfig = {}) {
  const res = await api.put<ApiResponse<T>>(url, data, config);
  return res.data;
}

export async function del<T>(url: string, config: AxiosRequestConfig = {}) {
  const res = await api.delete<ApiResponse<T>>(url, config);
  return res.data;
}

export async function request<T>(config: AxiosRequestConfig) {
  const res = await api.request<ApiResponse<T>>(config);
  return res.data;
}

const apiClient = {
  get,
  post,
  put,
  delete: del,
  request,
};

export default apiClient;