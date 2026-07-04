import { axiosInstance } from "../lib/axios";
import type { RegisterDto, LoginDto, TokenResponse, ProfileResponse } from "../types/api";

export const authApi = {
  register: (data: RegisterDto) =>
    axiosInstance.post<TokenResponse>("/auth/register", data),

  login: (data: LoginDto) =>
    axiosInstance.post<TokenResponse>("/auth/login", data),

  profile: () =>
    axiosInstance.get<ProfileResponse>("/auth/profile"),
};
