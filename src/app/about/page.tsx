import Image from "next/image";

export const metadata = {
  title: "درباره ما | پورتال دانشگاه",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 px-4" dir="rtl">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">درباره ما</h1>
          <div className="w-24 h-1 bg-rose-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              به پورتال جامع ما خوش آمدید. هدف ما ارائه بهترین و سریع‌ترین خدمات آموزشی و پژوهشی به دانشجویان و اساتید گرامی است. ما با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا، تلاش می‌کنیم تا تجربه‌ای بی‌نظیر از آموزش الکترونیک را برای شما فراهم آوریم.
            </p>
            <p>
              سیستم جامع ما امکان مدیریت یکپارچه کاربران، دوره‌های آموزشی و انتخاب واحد را با بالاترین سطح امنیت و کارایی در اختیار شما قرار می‌دهد.
            </p>
            <div className="pt-4 flex gap-4">
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex-1 text-center">
                <h3 className="font-bold text-rose-600 text-2xl mb-1">+۵۰۰۰</h3>
                <span className="text-sm">دانشجو فعال</span>
              </div>
              <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex-1 text-center">
                <h3 className="font-bold text-rose-600 text-2xl mb-1">+۲۰۰</h3>
                <span className="text-sm">دوره آموزشی</span>
              </div>
            </div>
          </div>

          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-blue-500/20 mix-blend-multiply z-10" />
            <div className="w-full h-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-gray-400 dark:text-gray-600">تصویر دانشگاه / مجموعه</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
