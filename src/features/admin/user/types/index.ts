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

