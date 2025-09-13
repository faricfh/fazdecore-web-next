export interface UserErrorsMessage {
  nama?: string;
  username?: string;
  password?: string;
  id_user_role?: string;
}

export interface UserError {
  message?: string | null;
  errors?: {
    nama?: string[] | null;
    username?: string[] | null;
    password?: string[] | null;
    id_user_role?: string[] | null;
  };
}

export interface ResetPasswordError {
  message?: string | null;
  errors?: {
    password?: string[] | null;
    password_confirmation?: string[] | null;
  };
}
