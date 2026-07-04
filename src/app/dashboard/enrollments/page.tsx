"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { courseApi } from "@/services/courses";
import { enrollmentApi } from "@/services/enrollments";
import { userApi } from "@/services/users"; 
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Enrollments() {
  const { profileQuery } = useAuth();
  const user = profileQuery.data; 
  
  const queryClient = useQueryClient();

  const [selectedCourseId, setSelectedCourseId] = useState<string>("");

  const { data: allCourses } = useQuery({ 
    queryKey: ["courses"], 
    queryFn: async () => {
      const response = await courseApi.getAll() as any;
      return Array.isArray(response) ? response : (response?.data || []);
    }
  });

  const { data: allUsers } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await userApi.getAll() as any;
      return Array.isArray(response) ? response : (response?.data || []);
    },
    enabled: user?.role === "teacher" || user?.role === "admin",
  });

  const { data: myEnrollments } = useQuery({ 
    queryKey: ["myEnrollments"], 
    queryFn: async () => await enrollmentApi.getMyEnrollments(),
    enabled: user?.role === "student"
  });

  const { data: courseEnrollments } = useQuery({
    queryKey: ["courseEnrollments", selectedCourseId],
    queryFn: async () => await enrollmentApi.getCourseEnrollments(selectedCourseId),
    enabled: !!selectedCourseId && (user?.role === "teacher" || user?.role === "admin"),
  });

  const enrollMutation = useMutation({
    mutationFn: (courseId: string) => enrollmentApi.enroll({ courseId }),
    onSuccess: () => {
      alert("درس با موفقیت اخذ شد");
      queryClient.invalidateQueries({ queryKey: ["myEnrollments"] });
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || "خطایی در اخذ درس رخ داد";
      alert(errorMessage);
    }
  });

  const dropMutation = useMutation({
    mutationFn: enrollmentApi.dropCourse,
    onSuccess: () => {
      alert("درس با موفقیت حذف شد");
      queryClient.invalidateQueries({ queryKey: ["myEnrollments"] });
    },
    onError: (error: any) => {
      const errorMessage = error.response?.data?.message || "خطایی در حذف درس رخ داد";
      alert(errorMessage);
    }
  });

  if (profileQuery.isLoading) {
    return <div>در حال بارگذاری اطلاعات کاربر...</div>;
  }

  if (user?.role === "student") {
    return (
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>دروس قابل اخذ</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {allCourses?.map((course: any) => (
              <div key={course.id || course._id} className="flex justify-between items-center border p-2 rounded">
                <span>{course.title} (واحد: {course.units})</span>
                <Button size="sm" onClick={() => enrollMutation.mutate(course.id || course._id)}>اخذ درس</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>دروس اخذ شده من</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {myEnrollments?.length === 0 && <p className="text-sm text-gray-500">درسی اخذ نکرده‌اید.</p>}
            {myEnrollments?.map((enrollment: any) => {
              const courseDetails = allCourses?.find((c: any) => (c.id || c._id) === enrollment.courseId);
              return (
                <div key={enrollment.id || enrollment._id} className="flex justify-between items-center border p-2 rounded bg-gray-50">
                  <span>{courseDetails?.title || `شناسه درس: ${enrollment.courseId}`}</span>
                  <Button variant="destructive" size="sm" onClick={() => dropMutation.mutate(enrollment.courseId)}>حذف</Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>مشاهده دانشجویان هر درس</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block mb-2 text-sm font-medium">انتخاب درس:</label>
          <select
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-950"
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
          >
            <option value="" disabled>یک درس را انتخاب کنید...</option>
            {allCourses?.map((course: any) => (
              <option key={course.id || course._id} value={course.id || course._id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        {selectedCourseId && (
          <div className="mt-4">
            <h3 className="font-bold mb-2">لیست دانشجویان ثبت‌نامی:</h3>
            <div className="space-y-2">
              {!courseEnrollments || courseEnrollments.length === 0 ? (
                <p className="text-sm text-gray-500">هیچ دانشجویی این درس را اخذ نکرده است.</p>
              ) : (
                courseEnrollments.map((enrollment: any) => {
                  const studentInfo = allUsers?.find((u: any) => u.id === enrollment.studentId);
                  return (
                    <div key={enrollment.id || enrollment._id} className="border p-2 rounded bg-slate-50 flex justify-between">
                      <span>نام دانشجو: <strong>{studentInfo?.username || "نامشخص"}</strong></span>
                      <span className="text-sm text-gray-500">شناسه: {enrollment.studentId}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
