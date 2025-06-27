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
