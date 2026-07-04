"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/services/users";
import { UserDto, UserResponse } from "@/types/users";

export function useUsers(filter?: { search?: string; role?: string }) {
  const queryClient = useQueryClient();

  const usersQuery = useQuery<UserResponse[]>({
    queryKey: ["users", filter],
    queryFn: async () => {
      const res = await userApi.getAll(filter);
      return res.data;
    },
  });

  const createUserMutation = useMutation<void, Error, UserDto>({
    mutationFn: async (data) => {
      await userApi.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const updateRoleMutation = useMutation<
    void,
    Error,
    { id: string; role: string }
  >({
    mutationFn: async ({ id, role }) => {
      await userApi.updateRole(id, role);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const deleteUserMutation = useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await userApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    usersQuery,
    createUserMutation,
    updateRoleMutation,
    deleteUserMutation,
  };
}
