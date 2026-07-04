
import FloatingAIChat from "@/components/FloatingAIChat";
import "./globals.css";
import { Providers } from "./providers";

export const metadata = {
  title: "سامانه دانشگاه",
  description: "صفحه اصلی",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" suppressHydrationWarning dir="rtl">
      <body className="font-yekan">
        <Providers>
          {children}
          <FloatingAIChat />ّ
        </Providers>
      </body>
    </html>
  );
}


