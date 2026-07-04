// app/profile/page.tsx
"use client";

import { useState, useEffect } from "react";
import { profileApi } from "../../../services/profiles"; 
import { Button } from "@/components/ui/button"; 
import { Input } from "@/components/ui/input";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        // چون API مستقیما دیتا را برمی‌گرداند، دیگر نیازی به .data نیست
        const data = await profileApi.getMyProfile();
        setProfile(data);
        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
        });
      } catch (err: any) {
        if (err.response?.status === 404) {
          setProfile(null);
        } else {
          setError("خطا در دریافت اطلاعات. لطفا دوباره تلاش کنید.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      if (profile) {
        // نکته مهم: در MongoDB معمولا آیدی با _id ذخیره می‌شود. 
        // اگر profile.id کار نکرد، آن را به profile._id تغییر دهید.
        const profileId = profile.id || profile._id; 
        
        const data = await profileApi.updateProfile(profileId, formData);
        setProfile(data); // اینجا هم .data حذف شد
        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
        });
        alert("پروفایل با موفقیت بروزرسانی شد.");
        return;
      } else {
        const data = await profileApi.createProfile(formData);
        setProfile(data); // اینجا هم .data حذف شد
        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
        });
        alert("پروفایل شما با موفقیت ایجاد شد.");
        return;
      }
    } catch (err: any) {
      // چاپ خطای واقعی در کنسول برای دیباگ
      console.error("خطای کامل بک‌اند:", err);
      console.error("دیتیل خطا:", err.response?.data);
      
      // نمایش پیام خطای دقیق‌تر اگر از سمت بک‌اند ارسال شده باشد
      const backendMessage = err.response?.data?.message;
      
      // اگر بک‌اند آرایه‌ای از خطاها فرستاده باشد (مثل خطای Validation در NestJS)
      if (Array.isArray(backendMessage)) {
        setError(backendMessage.join(" ، "));
      } else {
        setError(backendMessage || "خطایی در ذخیره اطلاعات رخ داد.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center">در حال بارگذاری...</div>;

  // ... (بقیه کد فرم دقیقا مثل قبل است)
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {profile ? "ویرایش پروفایل" : "تکمیل پروفایل (کاربر جدید)"}
      </h2>

      {!profile && (
        <div className="mb-4 p-3 text-sm text-amber-800 bg-amber-50 rounded-md">
          شما هنوز پروفایلی ایجاد نکرده‌اید. لطفاً فرم زیر را تکمیل کنید.
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 text-sm text-red-800 bg-red-50 rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* این بخش بدون تغییر باقی می‌ماند */}
        <div>
          <label className="block text-sm font-medium mb-1">نام</label>
          <Input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="مثال: علی"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">نام خانوادگی</label>
          <Input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="مثال: رضایی"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">ایمیل</label>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="ali@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">شماره تماس</label>
          <Input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="09123456789"
          />
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "در حال ذخیره..." : (profile ? "بروزرسانی پروفایل" : "ثبت پروفایل")}
        </Button>
      </form>
    </div>
  );
}
