"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { gradeApi } from "@/services/grades";
import { courseApi } from "@/services/courses";
import { userApi } from "@/services/users";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Award,
  BookOpen,
  TrendingUp,
  CheckCircle,
  XCircle,
  FileText,
  GraduationCap,
} from "lucide-react";

const TERM_LABELS: Record<string, string> = {
  current: "ترم جاری",
  "1404-1": "نیم‌سال اول ۱۴۰۴",
  "1404-2": "نیم‌سال دوم ۱۴۰۴",
  "1403-1": "نیم‌سال اول ۱۴۰۳",
  "1403-2": "نیم‌سال دوم ۱۴۰۳",
};

function getTermLabel(term: string): string {
  return TERM_LABELS[term] || term;
}

function getGradeColor(grade: number): string {
  if (grade >= 17) return "text-green-600";
  if (grade >= 14) return "text-blue-600";
  if (grade >= 10) return "text-amber-600";
  return "text-red-600";
}

function getStatusBadge(status: string) {
  if (status === "قبول") {
    return (
      <span className="px-2 py-0.5 rounded text-xs bg-green-100 text-green-700 inline-flex items-center gap-1">
        <CheckCircle size={12} />
        قبول
      </span>
    );
  }
  return (
    <span className="px-2 py-0.5 rounded text-xs bg-red-100 text-red-700 inline-flex items-center gap-1">
      <XCircle size={12} />
      مردود
    </span>
  );
}

export default function Grades() {
  const { profileQuery } = useAuth();
  const user = profileQuery?.data;
  const queryClient = useQueryClient();

  const [gradeForm, setGradeForm] = useState({ studentId: "", courseId: "", grade: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>("");

  const isStudent = user?.role === "student";
  const isTeacher = user?.role === "teacher";
  const isAdmin = user?.role === "admin";

  // کارنامه دانشجو
  const { data: transcript, isLoading: transcriptLoading } = useQuery({
    queryKey: ["transcript"],
    queryFn: async () => {
      const res = await gradeApi.getMyTranscript();
      return res.data;
    },
    enabled: isStudent,
  });

  // لیست دانشجویان برای استاد/ادمین
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await userApi.getAll();
      return Array.isArray(res) ? res : (res as any)?.data || [];
    },
    enabled: isTeacher || isAdmin,
  });

  const { data: courses } = useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const res = await courseApi.getAll();
      return Array.isArray(res) ? res : (res as any)?.data || [];
    },
  });

  const { data: allGrades } = useQuery({
    queryKey: ["allGrades"],
    queryFn: async () => {
      const res = await gradeApi.findAll();
      return Array.isArray(res) ? res : (res as any)?.data || [];
    },
    enabled: isTeacher || isAdmin,
  });

  const students = users?.filter((u: any) => u.role === "student") || [];
  const getStudentName = (id: string) =>
    students.find((s: any) => (s.id || s._id) === id)?.username || "نامشخص";
  const getCourseName = (id: string) =>
    courses?.find((c: any) => (c.id || c._id) === id)?.title || "نامشخص";

  const availableCourses = isAdmin
    ? courses
    : courses?.filter((c: any) => c.teacherId === user?.id || c.teacher === user?.id);

  const visibleGrades = isAdmin
    ? allGrades
    : allGrades?.filter((g: any) =>
        availableCourses?.some((c: any) => (c.id || c._id) === g.courseId)
      );

  const submitGradeMutation = useMutation({
    mutationFn: (data: any) => gradeApi.create(data).then((r) => r.data),
    onSuccess: () => {
      alert("نمره ثبت شد");
      setGradeForm({ studentId: "", courseId: "", grade: "" });
      queryClient.invalidateQueries({ queryKey: ["allGrades"] });
    },
  });

  const updateGradeMutation = useMutation({
    mutationFn: ({ id, grade }: { id: string; grade: number }) =>
      gradeApi.update(id, { grade }).then((r) => r.data),
    onSuccess: () => {
      alert("نمره با موفقیت ویرایش شد");
      setEditingId(null);
      queryClient.invalidateQueries({ queryKey: ["allGrades"] });
    },
  });

  if (profileQuery?.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // ════ ویوی دانشجو: کارنامه ════
  if (isStudent) {
    if (transcriptLoading) {
      return (
        <div className="flex justify-center items-center h-64">
          <div className="w-10 h-10 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin"></div>
        </div>
      );
    }

    if (!transcript || transcript.totalCourses === 0) {
      return (
        <Card>
          <CardContent className="py-16 text-center">
            <GraduationCap className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg">هنوز نمره‌ای برای شما ثبت نشده است</p>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="space-y-6" dir="rtl">
        {/* هدر کارنامه */}
        <div className="bg-gradient-to-r from-rose-500 to-rose-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap size={32} />
            <h1 className="text-2xl font-bold">کارنامه تحصیلی</h1>
          </div>
          <p className="text-rose-100 text-sm mb-4">
            {user?.username} عزیز، خلاصه عملکرد تحصیلی شما
          </p>

          {/* KPI ها */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <Award size={18} className="text-yellow-200" />
                <span className="text-rose-100 text-sm">معدل کل</span>
              </div>
              <p className="text-3xl font-bold">{transcript.totalGPA.toFixed(2)}</p>
              <p className="text-xs text-rose-200 mt-1">از ۲۰</p>
            </div>

            <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <BookOpen size={18} className="text-blue-200" />
                <span className="text-rose-100 text-sm">واحدهای گذرانده</span>
              </div>
              <p className="text-3xl font-bold">{transcript.totalUnits}</p>
              <p className="text-xs text-rose-200 mt-1">واحد درسی</p>
            </div>

            <div className="bg-white/15 backdrop-blur rounded-xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <FileText size={18} className="text-green-200" />
                <span className="text-rose-100 text-sm">تعداد دروس</span>
              </div>
              <p className="text-3xl font-bold">{transcript.totalCourses}</p>
              <p className="text-xs text-rose-200 mt-1">درس ثبت شده</p>
            </div>
          </div>
        </div>

        {/* لیست ترم‌ها */}
        {transcript.terms.map((term: any) => (
          <Card key={term.term} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-l from-rose-50 to-transparent dark:from-gray-800">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen size={20} className="text-rose-600" />
                  {getTermLabel(term.term)}
                </CardTitle>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-gray-500">
                    {term.units} واحد
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full font-bold ${getGradeColor(
                      term.gpa
                    )} bg-gray-50`}
                  >
                    معدل: {term.gpa.toFixed(2)}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                  <tr>
                    <th className="text-right p-3 text-sm font-semibold">کد درس</th>
                    <th className="text-right p-3 text-sm font-semibold">نام درس</th>
                    <th className="text-center p-3 text-sm font-semibold">واحد</th>
                    <th className="text-center p-3 text-sm font-semibold">نمره</th>
                    <th className="text-center p-3 text-sm font-semibold">وضعیت</th>
                  </tr>
                </thead>
                <tbody>
                  {term.courses.map((c: any) => (
                    <tr
                      key={c.courseId}
                      className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                    >
                      <td className="p-3 text-sm font-mono">{c.courseCode}</td>
                      <td className="p-3 text-sm font-medium">{c.courseTitle}</td>
                      <td className="p-3 text-sm text-center">{c.units}</td>
                      <td
                        className={`p-3 text-center text-lg font-bold ${getGradeColor(
                          c.grade
                        )}`}
                      >
                        {c.grade.toFixed(1)}
                      </td>
                      <td className="p-3 text-center">{getStatusBadge(c.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        ))}

        {/* توضیحات */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900">
          <div className="flex items-start gap-2">
            <TrendingUp size={18} className="mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold mb-1">راهنمای کارنامه:</p>
              <ul className="space-y-1 text-xs">
                <li>• معدل کل از تقسیم مجموع (نمره × واحد) بر مجموع واحدها محاسبه می‌شود</li>
                <li>• نمره قبولی: ۱۰ و بالاتر</li>
                <li>• دروس مردودی باید مجدداً اخذ شوند</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ════ ویوی استاد و ادمین ════
  return (
    <div className="space-y-6" dir="rtl">
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>{isAdmin ? "ثبت نمره (مدیریت)" : "ثبت نمره دروس من"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 flex flex-col">
          <select
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            value={gradeForm.studentId}
            onChange={(e) => setGradeForm({ ...gradeForm, studentId: e.target.value })}
          >
            <option value="" disabled>انتخاب دانشجو...</option>
            {students.map((student: any) => (
              <option key={student.id || student._id} value={student.id || student._id}>
                {student.username}
              </option>
            ))}
          </select>

          <select
            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
            value={gradeForm.courseId}
            onChange={(e) => setGradeForm({ ...gradeForm, courseId: e.target.value })}
          >
            <option value="" disabled>انتخاب درس...</option>
            {availableCourses?.map((course: any) => (
              <option key={course.id || course._id} value={course.id || course._id}>
                {course.title || course.name}
              </option>
            ))}
          </select>

          <Input
            type="number"
            placeholder="نمره (۰ تا ۲۰)"
            value={gradeForm.grade}
            onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value })}
          />

          <Button
            disabled={!gradeForm.studentId || !gradeForm.courseId || !gradeForm.grade}
            onClick={() =>
              submitGradeMutation.mutate({
                studentId: gradeForm.studentId,
                courseId: gradeForm.courseId,
                grade: Number(gradeForm.grade),
              })
            }
          >
            {submitGradeMutation.isPending ? "در حال ثبت..." : "ثبت نمره"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>لیست نمرات ثبت شده</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!visibleGrades || visibleGrades.length === 0 ? (
            <p className="text-sm text-gray-500">نمره‌ای یافت نشد.</p>
          ) : (
            visibleGrades.map((g: any) => (
              <div
                key={g.id || g._id}
                className="border p-4 rounded-md flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50"
              >
                <div className="flex flex-col text-sm">
                  <span className="font-semibold text-slate-800">
                    دانشجو: {getStudentName(g.studentId)}
                  </span>
                  <span className="text-slate-600">درس: {getCourseName(g.courseId)}</span>
                </div>

                <div className="flex items-center gap-2">
                  {editingId === (g.id || g._id) ? (
                    <>
                      <Input
                        type="number"
                        className="w-20 h-8"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                      />
                      <Button
                        size="sm"
                        onClick={() =>
                          updateGradeMutation.mutate({
                            id: g.id || g._id,
                            grade: Number(editValue),
                          })
                        }
                        disabled={updateGradeMutation.isPending || !editValue}
                      >
                        ذخیره
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingId(null)}
                      >
                        لغو
                      </Button>
                    </>
                  ) : (
                    <>
                      <span className="font-bold text-lg w-12 text-center">
                        {g.grade}
                      </span>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setEditingId(g.id || g._id);
                          setEditValue(String(g.grade));
                        }}
                      >
                        ویرایش
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
