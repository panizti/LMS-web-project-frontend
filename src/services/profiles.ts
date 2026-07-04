import { ProfileDto, ProfileResponse } from "../types/profiles";
import { axiosInstance } from "../lib/axios";

export const profileApi = {
  // نام متد به createProfile تغییر کرد تا خطای فرانت‌اند برطرف شود
  createProfile: async (data: ProfileDto): Promise<ProfileResponse> => {
    const response = await axiosInstance.post<ProfileResponse>("/profiles", data);
    return response.data;
  },

  findAll: async (): Promise<ProfileResponse[]> => {
    const response = await axiosInstance.get<ProfileResponse[]>("/profiles");
    return response.data;
  },

  getMyProfile: async (): Promise<ProfileResponse> => {
    const response = await axiosInstance.get<ProfileResponse>("/profiles/me");
    return response.data;
  },

  findByUserId: async (userId: string): Promise<ProfileResponse> => {
    const response = await axiosInstance.get<ProfileResponse>(`/profiles/${userId}`);
    return response.data;
  },

  // نام متد به updateProfile تغییر کرد
  updateProfile: async (userId: string, data: Partial<ProfileDto>): Promise<ProfileResponse> => {
    const response = await axiosInstance.patch<ProfileResponse>(`/profiles/${userId}`, data);
    return response.data;
  },

  delete: async (userId: string): Promise<{ success: boolean }> => {
    const response = await axiosInstance.delete<{ success: boolean }>(`/profiles/${userId}`);
    return response.data;
  },
};
