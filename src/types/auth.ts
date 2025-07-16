import { User } from "./user";

export interface AuthLogin {
  user?: User | null;
  access_token?: string | null;
  token_type?: string | null;
  expires_in?: number | null;
}

export interface AuthLoginError {
  message?: string | null;
  errors?: {
    username?: Array<string> | null;
    password?: Array<string> | null;
  };
}

export interface AuthLogout {
  success?: boolean | null;
  message?: string | null;
}

export interface AuthLogoutError {
  message?: string | null;
}
