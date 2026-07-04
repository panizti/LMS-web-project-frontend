import { UserDto, UserResponse } from "@/types/users";
import { axiosInstance } from "../lib/axios";

export const userApi = {
  getMe: () => 
    axiosInstance.get<UserResponse>("/users/me"),

  getAll: (params?: { search?: string; role?: string }) =>
    axiosInstance.get<UserResponse[]>("/users", { params }),

  create: (data: UserDto) => 
    axiosInstance.post<UserResponse>("/users", data),

  updateRole: (id: string, role: string) => 
    axiosInstance.patch<UserResponse>(`/users/${id}/role`, { role }),

  delete: (id: string) => 
    axiosInstance.delete<{ success: boolean }>(`/users/${id}`),
};
