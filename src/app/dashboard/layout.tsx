import { ReactNode } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen" dir="rtl">
      <aside className="w-64 bg-gray-100 dark:bg-gray-900 border-r">
        <Sidebar />
      </aside>

      <div className="flex-1 flex flex-col">
        
        <Header />
  

        <main className="flex-1 p-6 bg-gray-50 dark:bg-gray-800">
          {children}
        </main>

        <Footer />


      </div>
    </div>
  );
}
