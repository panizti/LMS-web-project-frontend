import { CourseDto, CourseResponse } from "@/types/courses";
import { axiosInstance } from "../lib/axios";


export const courseApi = {
  create: (data: CourseDto) =>
    axiosInstance.post<CourseResponse>("/courses", data),

  getAll: () =>
    axiosInstance.get<CourseResponse[]>("/courses"),

  getById: (id: string | number) =>
    axiosInstance.get<CourseResponse>(`/courses/${id}`),

  update: (id: string | number, data: CourseDto) =>
    axiosInstance.patch<CourseResponse>(`/courses/${id}`, data),

  delete: (id: string | number) =>
    axiosInstance.delete<{ success: boolean }>(`/courses/${id}`),
};
