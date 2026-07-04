"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/services/users";
import {
  Trash2,
  UserCog,
  Loader2,
  Search,
  Users as UsersIcon,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState, useMemo } from "react";
import { UserResponse } from "@/types/users";

const ROLE_LABELS: Record<string, { label: string; color: string }> = {
  admin: { label: "مدیر گروه", color: "bg-purple-100 text-purple-700" },
  teacher: { label: "استاد", color: "bg-blue-100 text-blue-700" },
  student: { label: "دانشجو", color: "bg-green-100 text-green-700" },
};

export default function UsersPage() {
  const queryClient = useQueryClient();
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await userApi.getAll();
      return response.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => userApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      alert("کاربر با موفقیت حذف شد");
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: string }) =>
      userApi.updateRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setEditingRole(null);
      alert("نقش کاربر با موفقیت بروزرسانی شد");
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("آیا از حذف این کاربر اطمینان دارید؟")) {
      deleteMutation.mutate(id);
    }
  };

  const handleRoleChange = (id: string, newRole: string) => {
    updateRoleMutation.mutate({ id, role: newRole });
  };

  // ─── فیلتر کاربران ───
  const filteredUsers = useMemo(() => {
    if (!users) return [];
    const q = searchQuery.trim().toLowerCase();

    return users.filter((user: UserResponse) => {
      const matchesSearch = !q || user.username.toLowerCase().includes(q);
      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, searchQuery, roleFilter]);

  // ─── آمار ───
  const stats = useMemo(() => {
    if (!users)
      return { total: 0, students: 0, teachers: 0, admins: 0, filtered: 0 };
    return {
      total: users.length,
      students: users.filter((u: any) => u.role === "student").length,
      teachers: users.filter((u: any) => u.role === "teacher").length,
      admins: users.filter((u: any) => u.role === "admin").length,
      filtered: filteredUsers.length,
    };
  }, [users, filteredUsers]);

  const resetFilters = () => {
    setSearchQuery("");
    setRoleFilter("all");
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-blue-500 w-8 h-8" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">
        خطا در دریافت لیست کاربران!
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      {/* ─── هدر ─── */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">مدیریت کاربران</h1>
          <p className="text-gray-500 mt-1 text-sm">
            مشاهده، ویرایش نقش و حذف کاربران سیستم
          </p>
        </div>
      </div>

      {/* ─── کارت‌های آمار ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <UsersIcon className="text-blue-600" size={24} />
            <span className="text-2xl font-bold text-blue-700">
              {stats.total}
            </span>
          </div>
          <p className="text-xs text-blue-700 font-medium">کل کاربران</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <GraduationCap className="text-green-600" size={24} />
            <span className="text-2xl font-bold text-green-700">
              {stats.students}
            </span>
          </div>
          <p className="text-xs text-green-700 font-medium">دانشجویان</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="text-amber-600" size={24} />
            <span className="text-2xl font-bold text-amber-700">
              {stats.teachers}
            </span>
          </div>
          <p className="text-xs text-amber-700 font-medium">اساتید</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <ShieldCheck className="text-purple-600" size={24} />
            <span className="text-2xl font-bold text-purple-700">
              {stats.admins}
            </span>
          </div>
          <p className="text-xs text-purple-700 font-medium">مدیران گروه</p>
        </div>
      </div>

      {/* ─── فیلترها ─── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* جستجو */}
          <div className="flex-1 relative">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="جستجو بر اساس نام کاربری..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* فیلتر نقش */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-rose-400 bg-white"
          >
            <option value="all">همه نقش‌ها ({stats.total})</option>
            <option value="student">دانشجو ({stats.students})</option>
            <option value="teacher">استاد ({stats.teachers})</option>
            <option value="admin">مدیر گروه ({stats.admins})</option>
          </select>

          {/* دکمه ریست */}
          {(searchQuery || roleFilter !== "all") && (
            <button
              onClick={resetFilters}
              className="px-4 py-2.5 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
            >
              <X size={16} />
              پاک کردن
            </button>
          )}
        </div>

        {/* خلاصه فیلتر */}
        {(searchQuery || roleFilter !== "all") && (
          <div className="mt-3 text-xs text-gray-500 flex items-center gap-2">
            <span className="px-2 py-1 bg-rose-50 text-rose-700 rounded-full">
              {stats.filtered} نتیجه
            </span>
            {searchQuery && <span>جستجو: «{searchQuery}»</span>}
            {roleFilter !== "all" && (
              <span>نقش: {ROLE_LABELS[roleFilter]?.label || roleFilter}</span>
            )}
          </div>
        )}
      </div>

      {/* ─── جدول کاربران ─── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-4">نام کاربری</th>
                <th className="px-6 py-4">نقش فعلی</th>
                <th className="px-6 py-4">تغییر نقش</th>
                <th className="px-6 py-4">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user: UserResponse) => {
                const roleInfo = ROLE_LABELS[user.role] || {
                  label: user.role,
                  color: "bg-gray-100 text-gray-700",
                };

                return (
                  <tr
                    key={user.id}
                    className="bg-white border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 text-white flex items-center justify-center font-bold text-sm">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <span>{user.username}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${roleInfo.color}`}
                      >
                        {roleInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {editingRole === user.id ? (
                        <select
                          className="border rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
                          defaultValue={user.role}
                          onChange={(e) =>
                            handleRoleChange(user.id, e.target.value)
                          }
                          disabled={updateRoleMutation.isPending}
                        >
                          <option value="student">دانشجو</option>
                          <option value="teacher">استاد</option>
                          <option value="admin">مدیر گروه</option>
                        </select>
                      ) : (
                        <button
                          onClick={() => setEditingRole(user.id)}
                          className="text-blue-500 hover:text-blue-700 flex items-center gap-1"
                        >
                          <UserCog size={16} /> ویرایش نقش
                        </button>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(user.id)}
                        disabled={deleteMutation.isPending}
                        className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                        title="حذف کاربر"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="w-12 h-12 text-gray-300" />
                      <p className="text-gray-500">
                        {searchQuery || roleFilter !== "all"
                          ? "کاربری با این فیلتر یافت نشد"
                          : "هیچ کاربری یافت نشد"}
                      </p>
                      {(searchQuery || roleFilter !== "all") && (
                        <button
                          onClick={resetFilters}
                          className="mt-2 text-sm text-rose-600 hover:underline"
                        >
                          پاک کردن فیلترها
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
