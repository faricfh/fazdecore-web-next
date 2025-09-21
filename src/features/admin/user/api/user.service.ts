import apiClient from "@/lib/apiClient";
import { ApiResponse } from "@/types/api";
import { User, UserFilter } from "@/types/user";
import { AxiosError } from "axios";
import { TokenService } from "@shared/auth/token.service";
import { StatusCode } from "@/constants/statusCodes";

export default class UserService {
  static token: string = "";

  static async ensureToken() {
    if (!this.token) {
      this.token = await TokenService.getToken();
    }
  }

  static async getListUser(filter: UserFilter): Promise<ApiResponse<User[]>> {
    const queryParams = new URLSearchParams();

    if (filter.page != null) queryParams.append("page", String(filter.page));
    if (filter.perPage != null)
      queryParams.append("perPage", String(filter.perPage));
    if (filter.nama != null) queryParams.append("nama", filter.nama);
    if (filter.username != null)
      queryParams.append("username", filter.username);
    if (filter.id_user_role != null)
      queryParams.append("id_user_role", filter.id_user_role);
    if (filter.sort != null) queryParams.append("sort", filter.sort);

    const queryString = queryParams.toString();
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/user${
      queryString ? `?${queryString}` : ""
    }`;

    await this.ensureToken();
    return apiClient.get<User[]>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
  }

  static async getAllUser(): Promise<User[]> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/user?all=true`;
    await this.ensureToken();
    const { data } = await apiClient.get<User[]>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }

  static async getDetailUser(id: number): Promise<User | null> {
    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`;
      await this.ensureToken();
      const { data } = await apiClient.get<User>(url, {
        headers: {
          Authorization: `Bearer ${this.token}`,
        },
      });
      return data;
    } catch (e) {
      const error = e as AxiosError;
      if (error.status == StatusCode.NOT_FOUND) return null;
      throw error;
    }
  }

  static async save(body: FormData): Promise<User> {
    const id = body.get("id");
    const url = id
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`;

    await this.ensureToken();

    if (id) {
      body.append('_method', 'PUT');
    }

    const { data } = await apiClient.post<User>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });

    return data;
  }

  static async resetPassword(body: FormData): Promise<User> {
    const id = body.get("id");
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}/password`;
    await this.ensureToken();
    const { data } = await apiClient.post<User>(url, body, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }

  static async delete(id: number): Promise<User> {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`;
    await this.ensureToken();
    const { data } = await apiClient.delete<User>(url, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
    return data;
  }
}
