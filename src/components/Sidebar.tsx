"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  CalendarCheck,
  ClipboardList,
  BookOpen,
  CreditCard,
  UserCircle,
  LogOut,
  Pencil,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { removeToken } from "@/lib/utils";

export default function ResponsiveSidebar() {
  const [isMounted, setIsMounted] = useState(false); // اضافه کردن استیت برای بررسی مانت شدن
  const { profileQuery } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isEditOpen, setIsEditOpen] = useState(false);

  // اطمینان از اینکه کدهای وابسته به مرورگر بعد از مانت شدن اجرا می‌شوند
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // داده کاربر از API
  const user = profileQuery?.data;

  // اگر هنوز در کلاینت لود نشده یا دیتا در حال دریافت است
  if (!isMounted || profileQuery?.isLoading) {
    return (
      <aside className="fixed w-64 h-full flex items-center justify-center">
        <span className="text-gray-500">در حال بارگذاری...</span>
      </aside>
    );
  }

  const menuByRole = {
    admin: [
      { label: "پروفایل", icon: <UserCircle className="w-5 h-5" />, href: "/dashboard/profile" },
      { label: "کاربران", icon: <CalendarCheck className="w-5 h-5" />, href: "/dashboard/users" },
      { label: "لیست دروس", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/courses" },
      { label: "انتخاب واحد", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/enrollments" },
      { label: "نمرات", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/grades" },
      { label: "درخواست‌ها", icon: <ClipboardList className="w-5 h-5" />, href: "/dashboard/requests" },
    ],
    teacher: [
      { label: "پروفایل", icon: <UserCircle className="w-5 h-5" />, href: "/dashboard/profile" },
      { label: "لیست دروس", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/courses" },
      { label: "نمرات", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/grades" },
      { label: "درخواست‌ها", icon: <ClipboardList className="w-5 h-5" />, href: "/dashboard/requests" },
    ],
    student: [
      { label: "پروفایل", icon: <UserCircle className="w-5 h-5" />, href: "/dashboard/profile" },
      { label: "انتخاب واحد", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/enrollments" },
      { label: "نمرات", icon: <BookOpen className="w-5 h-5" />, href: "/dashboard/grades" },
    ],
    user: [
      { label: "پروفایل", icon: <UserCircle className="w-5 h-5" />, href: "/dashboard/profile" },
    ],
  };

  const role: "admin" | "student" | "teacher" | "user" = user?.role ?? "user";

  const menuItems = role === "admin" ? menuByRole.admin : menuByRole[role];

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  return (
    <>
      <aside
        className="fixed bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-xl z-50 flex md:flex-col items-center justify-between md:justify-start gap-4
          w-full h-16 px-4 md:w-64 md:h-full md:p-4"
        dir="rtl"
      >
        <div className="hidden md:flex flex-col items-center gap-2">
          <UserCircle className="w-14 h-14 text-rose-600" />
          <span className="text-sm text-gray-900 dark:text-white">
            {user?.username || "نام کاربر"}
          </span>
          <button
            onClick={() => setIsEditOpen(true)}
            className="flex items-center gap-1 text-xs text-rose-600 hover:underline"
          >
            <Pencil className="w-4 h-4" />
            ویرایش
          </button>
        </div>

        <div className="flex md:flex-col gap-3 flex-1 justify-center md:mt-6">
          {menuItems.map((item, i) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={i}
                href={item.href}
                className={`flex items-center gap-1 px-2 py-1 text-sm rounded transition hover:bg-rose-100 dark:hover:bg-gray-700 ${
                  isActive ? "bg-rose-100 dark:bg-gray-700" : ""
                }`}
              >
                {item.icon}
                <span className="hidden md:inline text-rose-600 font-medium">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4 md:flex-col md:mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-sm text-rose-600 hover:underline"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden md:inline">خروج</span>
          </button>
        </div>
      </aside>

      {isEditOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-gray-50">
              ویرایش اطلاعات
            </h2>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="نام"
                className="p-2 rounded border dark:bg-gray-700 dark:text-white"
              />
              <input
                type="email"
                placeholder="ایمیل"
                className="p-2 rounded border dark:bg-gray-700 dark:text-white"
              />
              <button
                type="submit"
                className="bg-rose-600 text-white p-2 rounded hover:bg-rose-700 transition"
              >
                ذخیره
              </button>
            </form>
            <button
              onClick={() => setIsEditOpen(false)}
              className="mt-4 text-rose-600 hover:underline text-sm"
            >
              بستن
            </button>
          </div>
        </div>
      )}
    </>
  );
}
