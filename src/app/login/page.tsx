"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Eye, EyeOff, User } from "lucide-react";
import Image from "next/image";
import { ModeToggle } from "@/components/ModeToggle";

export default function LoginPage() {
  const { loginMutation } = useAuth();
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate(
      { username, password },
      {
        onSuccess: () => {
          router.push("/dashboard");
        }
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-rose-200 dark:from-gray-900 dark:via-gray-950 dark:to-gray-800 flex flex-col items-center justify-center px-4 font-yekan relative">
      <div className="absolute top-4 right-4 z-50">
        <ModeToggle />
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-8 py-3 px-8 bg-white/40 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-3xl shadow-2xl mt-5 mb-5"
        dir="rtl"
      >
        <div className="flex justify-center mb-3">
          <Image
            src="/logoTabriz.png"
            alt="لوگو"
            width={150}
            height={150}
            className="dark:invert"
          />
        </div>

        <h2 className="text-center text-lg font-bold">خوش برگشتید</h2>

        <div className="relative">
          <input
            type="text"
            name="username"
            placeholder="نام کاربری"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full pl-10"
            required
          />
          <User className="absolute left-3 top-3 text-gray-400" />
        </div>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 w-full pl-10"
            required
          />
          {showPassword ? (
            <EyeOff
              className="absolute left-3 top-3 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <Eye
              className="absolute left-3 top-3 text-gray-400 cursor-pointer"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>

        <div className="flex justify-center mt-3">
          <Image
            src="/map.png"
            alt="تصویر فرم"
            width={80}
            height={80}
            className="dark:invert"
          />
        </div>

        {loginMutation.isError && (
          <p className="text-red-500 text-sm text-center">
            خطا در ورود. لطفاً دوباره تلاش کنید.
          </p>
        )}

        <button
          type="submit"
          disabled={loginMutation.isPending}
          className={`bg-red-500 text-white w-full py-2 rounded-lg text-lg transition-colors ${
            loginMutation.isPending ? "opacity-50 cursor-not-allowed" : "hover:bg-red-600"
          }`}
        >
          {loginMutation.isPending ? "در حال ورود..." : "ورود"}
        </button>

        <p className="text-center text-sm">
          حساب ندارید؟{" "}
          <a
            href="/register"
            className="text-red-500 font-semibold hover:underline"
          >
            ثبت‌نام کنید
          </a>
        </p>
      </form>
    </div>
  );
}
