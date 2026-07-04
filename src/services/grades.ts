import { GradeDto, GradeResponse } from "@/types/grades";
import { axiosInstance } from "../lib/axios";

export const gradeApi = {
  create: (data: GradeDto) =>
    axiosInstance.post<GradeResponse>("/grades", data),

  findAll: (courseId?: string | number) =>
    axiosInstance.get<GradeResponse[]>(`/grades${courseId ? `?courseId=${courseId}` : ""}`),

  getMyGrades: () =>
    axiosInstance.get<GradeResponse[]>("/grades/me"),

  getMyTranscript: () =>
    axiosInstance.get<{
      terms: Array<{
        term: string;
        courses: Array<{
          courseId: string;
          courseTitle: string;
          courseCode: string;
          units: number;
          grade: number;
          status: string;
        }>;
        gpa: number;
        units: number;
      }>;
      totalGPA: number;
      totalUnits: number;
      totalCourses: number;
    }>("/grades/transcript/me"),

  update: (id: string | number, data: Partial<GradeDto>) =>
    axiosInstance.patch<GradeResponse>(`/grades/${id}`, data),

  delete: (id: string | number) =>
    axiosInstance.delete<{ success: boolean }>(`/grades/${id}`),
};
