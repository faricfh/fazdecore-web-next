import { AppError, AppErrorData } from "@/types/app";
import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const axiosError = error as AxiosError;
    const status = axiosError.response?.status;
    const data = axiosError.response?.data as AppErrorData;

    const message =
      data?.message || axiosError.message || "Terjadi kesalahan jaringan";

    const appError: AppError = { status, message, data };

    return Promise.reject(appError);
  }
);

/*
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
*/

export default api;
