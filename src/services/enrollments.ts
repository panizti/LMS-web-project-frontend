import { EnrollmentDto, EnrollmentResponse } from "@/types/enrollments";
import { axiosInstance } from "../lib/axios";

export const enrollmentApi = {
  enroll: async (data: EnrollmentDto): Promise<EnrollmentResponse> => {
    const response = await axiosInstance.post<EnrollmentResponse>("/enrollments", data);
    return response.data;
  },

  getMyEnrollments: async (): Promise<EnrollmentResponse[]> => {
    const response = await axiosInstance.get<EnrollmentResponse[]>("/enrollments/me");
    return response.data;
  },

  getCourseEnrollments: async (courseId: string | number): Promise<EnrollmentResponse[]> => {
    const response = await axiosInstance.get<EnrollmentResponse[]>(`/enrollments/course/${courseId}`);
    return response.data;
  },

  dropCourse: async (courseId: string | number): Promise<{ success: boolean }> => {
    const response = await axiosInstance.delete<{ success: boolean }>(`/enrollments/${courseId}`);
    return response.data;
  },
};
