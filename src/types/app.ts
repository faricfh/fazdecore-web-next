export type AppError = {
  status?: number
  message?: string
  data?: AppErrorData
}

export type AppErrorData = {
  message?: string,
}