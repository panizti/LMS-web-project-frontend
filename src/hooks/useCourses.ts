"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { courseApi } from "@/services/courses";
import { CourseDto, CourseResponse } from "@/types/courses";


export function useCourses() {
  const queryClient = useQueryClient();

  const coursesQuery = useQuery<CourseResponse[]>({
    queryKey: ["courses"],
    queryFn: async () => {
      const res = await courseApi.getAll();
      return res.data;
    },
  });

  const courseByIdQuery = (id: number) =>
    useQuery<CourseResponse>({
      queryKey: ["courses", id],
      queryFn: async () => {
        const res = await courseApi.getById(id);
        return res.data;
      },
      enabled: !!id,
    });

  const createCourseMutation = useMutation<void, Error, CourseDto>({
    mutationFn: async (data) => {
      await courseApi.create(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });

  const updateCourseMutation = useMutation<
    void,
    Error,
    { id: number; data: CourseDto }
  >({
    mutationFn: async ({ id, data }) => {
      await courseApi.update(id, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["courses", variables.id] });
    },
  });

  const deleteCourseMutation = useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await courseApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses"] });
    },
  });

  return {
    coursesQuery,
    courseByIdQuery,
    createCourseMutation,
    updateCourseMutation,
    deleteCourseMutation,
  };
}
