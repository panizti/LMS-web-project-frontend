// hooks/useAuth.ts
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/services/auth";
import { setToken } from "@/lib/utils";
import type {
  LoginDto,
  RegisterDto,
  ProfileResponse,
  TokenResponse,
} from "@/types/api";

export function useAuth() {
  const queryClient = useQueryClient();

  const profileQuery = useQuery<ProfileResponse>({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await authApi.profile();
      return res.data;
    },
    enabled:
      typeof window !== "undefined"
        ? !!localStorage.getItem("access_token")
        : false,
  });

  const loginMutation = useMutation<TokenResponse, Error, LoginDto>({
    mutationFn: async (data) => {
      const res = await authApi.login(data);
      return res.data;
    },
    onSuccess: (data) => {
      setToken(data.access_token);
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const registerMutation = useMutation<void, Error, RegisterDto>({
    mutationFn: async (data) => {
      await authApi.register(data);
    },
  });

  return {
    profileQuery,
    loginMutation,
    registerMutation,
  };
}
