"use client";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16 px-4" dir="rtl">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">ارتباط با ما</h1>
          <div className="w-24 h-1 bg-rose-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            برای ثبت نظرات، پیشنهادات و یا طرح سوالات خود با ما در تماس باشید.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden">
          
          <div className="md:col-span-3 p-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200">ارسال پیام</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">نام و نام خانوادگی</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-colors"
                    placeholder="علی احمدی"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ایمیل</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-colors"
                    placeholder="example@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">موضوع پیام</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-colors"
                  placeholder="مشکل در ورود به پورتال"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">متن پیام</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-colors resize-none"
                  placeholder="پیام خود را اینجا بنویسید..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full md:w-auto px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-lg transition-colors shadow-md shadow-rose-600/20"
              >
                ارسال پیام
              </button>
            </form>
          </div>

          <div className="md:col-span-2 bg-gray-100 dark:bg-gray-800 p-8 flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                📍 آدرس
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                تبریز، بلوار ۲۹ بهمن، دانشگاه تبریز، ساختمان آموزش کل
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                📞 تلفن تماس
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm" dir="ltr">
                +98 41 3339 0000
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                ✉️ ایمیل
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                info@tabrizu.ac.ir
              </p>
            </div>

            <div className="pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">ساعات کاری:</h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex justify-between">
                  <span>شنبه تا چهارشنبه:</span>
                  <span>۸:۰۰ تا ۱۵:۳۰</span>
                </li>
                <li className="flex justify-between">
                  <span>پنجشنبه و جمعه:</span>
                  <span className="text-rose-500">تعطیل</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
