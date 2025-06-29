export interface AppError<D = unknown> {
  status?: number;
  message?: string;
  data?: D; // RESPONSE ERROR
};

export interface AppErrorData {
  message: string;
}
