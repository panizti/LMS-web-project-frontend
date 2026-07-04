"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { requestApi } from "@/services/requests";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle, XCircle, Clock, FileText, Plus } from "lucide-react";

const REQUEST_TYPES = [
  { value: "drop_course", label: "حذف درس" },
  { value: "course_complaint", label: "اعتراض به نمره" },
];

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  in_progress: { label: "در حال بررسی", color: "bg-yellow-100 text-yellow-700" },
  completed: { label: "تأیید شده", color: "bg-green-100 text-green-700" },
  rejected: { label: "رد شده", color: "bg-red-100 text-red-700" },
};

export default function RequestsPage() {
  const { profileQuery } = useAuth();
  const user = profileQuery.data;
  const queryClient = useQueryClient();

  const isStudent = user?.role === "student";
  const isAdminOrTeacher = user?.role === "admin" || user?.role === "teacher";

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ type: "", note: "" });

  const { data: requests, isLoading } = useQuery({
    queryKey: ["requests"],
    queryFn: () => requestApi.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: { type: string; note?: string }) =>
      requestApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      setShowForm(false);
      setFormData({ type: "", note: "" });
      alert("درخواست با موفقیت ثبت شد");
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || "خطا در ثبت درخواست");
    },
  });

  const processMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: "approve" | "reject" }) =>
      requestApi.process(id, action),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      alert("عملیات با موفقیت انجام شد");
    },
    onError: (err: any) => {
      alert(err.response?.data?.message || "خطا در پردازش درخواست");
    },
  });

  if (profileQuery.isLoading || isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-10 h-10 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* هدر */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            درخواست‌ها
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {isStudent
              ? "مشاهده و ثبت درخواست‌های جدید"
              : "بررسی و تأیید/رد درخواست‌های دانشجویان"}
          </p>
        </div>

        {isStudent && (
          <Button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2"
          >
            <Plus size={18} />
            درخواست جدید
          </Button>
        )}
      </div>

      {/* فرم ثبت درخواست (فقط دانشجو) */}
      {isStudent && showForm && (
        <Card className="border-rose-200">
          <CardHeader>
            <CardTitle className="text-lg">ثبت درخواست جدید</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                نوع درخواست
              </label>
              <select
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
              >
                <option value="">انتخاب کنید...</option>
                {REQUEST_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                توضیحات (اختیاری)
              </label>
              <textarea
                className="w-full border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                rows={3}
                value={formData.note}
                onChange={(e) =>
                  setFormData({ ...formData, note: e.target.value })
                }
                placeholder="توضیحات بیشتر درباره درخواست..."
              />
            </div>

            <div className="flex gap-2">
              <Button
                disabled={!formData.type || createMutation.isPending}
                onClick={() => createMutation.mutate(formData)}
              >
                {createMutation.isPending ? "در حال ثبت..." : "ثبت درخواست"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                انصراف
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* لیست درخواست‌ها */}
      {requests?.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">هنوز درخواستی ثبت نشده است</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {requests?.map((req: any) => {
            const status = STATUS_LABELS[req.status] || {
              label: req.status,
              color: "bg-gray-100 text-gray-700",
            };
            const typeLabel =
              REQUEST_TYPES.find((t) => t.value === req.type)?.label ||
              req.type;

            return (
              <Card key={req._id || req.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-lg">
                          {typeLabel}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </div>

                      {req.note && (
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {req.note}
                        </p>
                      )}

                      <p className="text-xs text-gray-400">
                        مرحله فعلی: {req.currentStep}
                      </p>
                    </div>

                    {/* دکمه‌های تأیید/رد برای استاد و ادمین */}
                    {isAdminOrTeacher && req.status === "in_progress" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-green-600 border-green-200 hover:bg-green-50"
                          onClick={() =>
                            processMutation.mutate({
                              id: req._id || req.id,
                              action: "approve",
                            })
                          }
                          disabled={processMutation.isPending}
                        >
                          <CheckCircle size={16} className="ml-1" />
                          تأیید
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 border-red-200 hover:bg-red-50"
                          onClick={() =>
                            processMutation.mutate({
                              id: req._id || req.id,
                              action: "reject",
                            })
                          }
                          disabled={processMutation.isPending}
                        >
                          <XCircle size={16} className="ml-1" />
                          رد
                        </Button>
                      </div>
                    )}

                    {/* آیکون وضعیت برای دانشجو */}
                    {isStudent && (
                      <div className="text-gray-400">
                        {req.status === "in_progress" && <Clock size={20} />}
                        {req.status === "completed" && (
                          <CheckCircle size={20} className="text-green-500" />
                        )}
                        {req.status === "rejected" && (
                          <XCircle size={20} className="text-red-500" />
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
