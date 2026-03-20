import { apiClient } from "@/lib/api";
import type { LoginCredentials, RegisterCredentials, User } from "../types";

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const res = await apiClient.post<{ data: { user: User; session: { accessToken: string } } }>(
      "/auth/login",
      credentials
    );
    return res.data;
  },

  register: async (credentials: RegisterCredentials) => {
    const res = await apiClient.post<{ data: { id: string; email: string } }>(
      "/auth/register",
      credentials
    );
    return res.data;
  },

  getMe: async () => {
    const res = await apiClient.get<{ data: User }>("/auth/me");
    return res.data;
  },

  logout: async () => {
    await apiClient.post("/auth/logout");
  },
};
