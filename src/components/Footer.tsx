// components/Footer.tsx
import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-4 px-5">
      <div className="container mx-auto grid md:grid-cols-3 gap-6 text-center md:text-right">
        {/* University Info */}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold text-rose-600">پورتال دانشگاه</h3>
          <p className="text-gray-600 dark:text-gray-300 text-xs leading-relaxed">
            سامانه یکپارچه خدمات آموزشی، مالی و رفاهی دانشگاه برای دانشجویان و
            اساتید.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold text-rose-600">لینک‌های سریع</h3>
          <div className="flex flex-col gap-1.5 text-gray-600 dark:text-gray-300">
            <Link
              href="/about"
              className="hover:text-rose-600 transition text-xs"
            >
              درباره ما
            </Link>
            <Link
              href="/contact"
              className="hover:text-rose-600 transition text-xs"
            >
              ارتباط با ما
            </Link>
            <Link
              href="/login"
              className="hover:text-rose-600 transition text-xs"
            >
              ورود به پورتال
            </Link>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex flex-col gap-2 items-center md:items-start">
          <h3 className="text-sm font-bold text-rose-600">ما را دنبال کنید</h3>
          <div className="flex gap-3 justify-center">
            <a
              href="#"
              aria-label="Facebook"
              className="hover:scale-110 transition"
            >
              <Facebook className="w-4 h-4 text-gray-500 dark:text-gray-300" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="hover:scale-110 transition"
            >
              <Instagram className="w-4 h-4 text-gray-500 dark:text-gray-300" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="hover:scale-110 transition"
            >
              <Twitter className="w-4 h-4 text-gray-500 dark:text-gray-300" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="hover:scale-110 transition"
            >
              <Linkedin className="w-4 h-4 text-gray-500 dark:text-gray-300" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 mt-5"></div>

      {/* Copyright */}
      <div className="mt-3 text-center text-gray-500 dark:text-gray-400 text-[11px] sm:text-xs">
        © {new Date().getFullYear()} تمامی حقوق محفوظ است | پورتال جامع دانشگاه
      </div>
    </footer>
  );
}
