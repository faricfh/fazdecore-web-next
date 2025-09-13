export interface User {
  id?: number | null;
  nama?: string | null;
  username?: string | null;
  email?: string | null;
  avatar?: string | null;
  password?: string | null;
  id_user_role?: string | null;
}

export interface UserFilter {
  page?: number | null;
  perPage?: number | null;
  nama?: string | null;
  username?: string | null;
  id_user_role?: string | null;
  sort?: string | null;
}
