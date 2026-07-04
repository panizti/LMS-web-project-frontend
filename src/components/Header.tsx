"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./ModeToggle";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { label: "درباره ما", href: "/about" },
    { label: "ارتباط با ما", href: "/contact" },
    { label: "خروج", href: "/login" },
  ];

  return (
    <header className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm py-2 px-4 sticky top-0 z-50" dir="rtl">
      <div className="container mx-auto flex justify-between items-center">
       
        {/* Logo */}
        <Image src="/logoTabriz.png" alt="Logo" width={36} height={36} className="rounded-full dark:invert" />

        {/* Navigation */}
        <nav className="flex gap-4 items-center">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={index}
                href={item.href}
                className={`text-sm font-medium transition hover:text-rose-600 ${
                  isActive ? "text-rose-600 border-b-2 border-rose-600 pb-0.5" : "text-gray-700 dark:text-gray-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
