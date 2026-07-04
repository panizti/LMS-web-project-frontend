"use client";

import { useAuth } from "@/hooks/useAuth";
import { User, ShieldCheck, BookOpen, Clock } from "lucide-react"; 

export default function DashboardPage() {
  const { profileQuery } = useAuth();

  if (profileQuery.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-600 rounded-full animate-spin"></div>
        <p className="text-gray-500 dark:text-gray-400 animate-pulse">در حال دریافت اطلاعات...</p>
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center max-w-md mx-auto mt-10">
        <p className="text-red-600 dark:text-red-400 font-medium">مشکلی در دریافت اطلاعات کاربر رخ داد.</p>
        <button 
          onClick={() => profileQuery.refetch()}
          className="mt-4 px-4 py-2 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-200 transition-colors"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  const user = profileQuery.data;

  const roleDisplay = {
    admin: { label: "مدیر گروه", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" },
    teacher: { label: "استاد", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
    student: { label: "دانشجو", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
    user: { label: "کاربر عادی", color: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" }
  };

  const currentRole = roleDisplay[(user?.role?.toLowerCase() as keyof typeof roleDisplay)] || roleDisplay.user;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      <div className="bg-gradient-to-r from-rose-500 to-rose-700 rounded-3xl p-8 text-white shadow-lg shadow-rose-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">داشبورد کاربری</h1>
            <p className="text-rose-100 text-lg">
              خوش آمدید، <span className="font-semibold text-white">{user?.username}</span> عزیز! 👋
            </p>
          </div>
          
          <div className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/20`}>
            {user?.role === 'admin' ? <ShieldCheck size={20} /> : <User size={20} />}
            <span>{currentRole.label}</span>
          </div>
        </div>
        
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
      </div>

      {user && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl">
                <User size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">اطلاعات حساب</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p className="flex justify-between border-b border-gray-50 dark:border-gray-800 pb-2">
                <span>نام کاربری:</span>
                <span className="font-medium text-gray-900 dark:text-gray-200">{user.username}</span>
              </p>
              <p className="flex justify-between pb-2">
                <span>سطح دسترسی:</span>
                <span className={`px-2 py-0.5 rounded text-xs ${currentRole.color}`}>
                  {currentRole.label}
                </span>
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
                <BookOpen size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">دوره‌های من</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
              برای مشاهده لیست دروس اخذ شده و مدیریت انتخاب واحد به بخش دوره‌ها مراجعه کنید.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">آخرین فعالیت‌ها</h3>
            </div>
            <div className="flex flex-col items-center justify-center h-20 text-gray-400 text-sm">
              <p>فعالیتی ثبت نشده است</p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
