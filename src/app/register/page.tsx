"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Eye, EyeOff, User } from "lucide-react";
import Image from "next/image";
import { ModeToggle } from "@/components/ModeToggle";

export default function RegisterPage() {
  const { registerMutation } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }
    setError("");

    registerMutation.mutate(
      { username: form.username, password: form.password },
      {
        onSuccess: () => {
          router.push("/login"); // بعد از ثبت نام موفق به صفحه لاگین برو
        },
        onError: (err: any) => {
          setError(err.message || "ثبت‌نام ناموفق بود.");
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-white to-rose-200 dark:from-gray-900 dark:via-gray-950 dark:to-gray-800 flex items-center justify-center px-4 relative font-yekan">
      {/* دکمه حالت روز و شب گوشه راست بالا */}
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm md:max-w-md lg:max-w-lg space-y-4 p-8 bg-white/40 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/10 rounded-3xl shadow-2xl mt-5 mb-5"
        dir="rtl"
      >
        <div className="flex justify-center mb-4">
          <Image
            src="/logo.png"
            alt="لوگو"
            width={120}
            height={120}
            className="dark:invert"
          />
        </div>

        <h2 className="text-center text-lg font-bold">خوش آمدید</h2>

        <div className="relative">
          <input
            type="text"
            name="username"
            placeholder="نام کاربری"
            value={form.username}
            onChange={handleChange}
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
            value={form.password}
            onChange={handleChange}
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

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="تکرار رمز عبور"
            value={form.confirmPassword}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-3 w-full pl-10"
            required
          />
          {showConfirmPassword ? (
            <EyeOff
              className="absolute left-3 top-3 text-gray-400 cursor-pointer"
              onClick={() => setShowConfirmPassword(false)}
            />
          ) : (
            <Eye
              className="absolute left-3 top-3 text-gray-400 cursor-pointer"
              onClick={() => setShowConfirmPassword(true)}
            />
          )}
        </div>

        {error && <p className="text-red-500 text-center">{error}</p>}
        {registerMutation.isError && (
          <p className="text-red-500 text-center">ثبت‌نام ناموفق بود</p>
        )}

        <div className="flex justify-center mt-4">
          <Image
            src="/map.png"
            alt="تصویر فرم"
            width={80}
            height={80}
            className="dark:invert"
          />
        </div>

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className={`bg-red-500 text-white w-full py-3 rounded-lg text-lg transition-colors ${
            registerMutation.isPending
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-red-600"
          }`}
        >
          {registerMutation.isPending ? "در حال ثبت‌نام..." : "ثبت نام"}
        </button>

        <p className="text-center text-sm">
          حساب دارید؟{" "}
          <a
            href="/login"
            className="text-red-500 font-semibold hover:underline"
          >
            وارد شوید
          </a>
        </p>
      </form>
    </div>
  );
}
