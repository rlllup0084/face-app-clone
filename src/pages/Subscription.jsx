import React from 'react';

const Subscription = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased transition-colors duration-200 min-h-screen">
      <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden mx-auto max-w-md shadow-2xl">
        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-4 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
          <button className="flex size-10 items-center justify-center rounded-full text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Manage Subscription</h1>
          <button className="flex size-10 items-center justify-center text-primary font-medium text-sm hover:opacity-80">
            Done
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-5 pb-8 space-y-8">
          {/* Active Plan Card (Hero) */}
          <section className="mt-4">
            <div className="relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark p-6 shadow-lg shadow-primary/5 border border-gray-100 dark:border-white/5 group">
              {/* Decorative Background Gradient */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-primary/20 blur-[60px] rounded-full"></div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center shadow-lg shadow-primary/30">
                    <span className="material-symbols-outlined text-white text-4xl">face_retouching_natural</span>
                  </div>
                  {/* Status Badge */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-gray-100 dark:border-gray-700">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wider">Active</span>
                  </div>
                </div>
                <div className="pt-2">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pro Yearly</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Renews on Nov 24, 2024</p>
                </div>
                <div className="w-full pt-2">
                  <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold h-12 rounded-full transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-xl">star</span>
                    Change Plan
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">Payment Method</h3>
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="h-10 w-14 rounded-md bg-white dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700 shrink-0">
                  {/* Visa Icon */}
                  <svg className="w-8 h-auto" fill="none" viewBox="0 0 32 10" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.9863 0.170898L9.04944 9.4716H6.46338L4.31804 2.10825C4.20455 1.63853 3.79153 1.25888 3.01362 0.854228L0.395508 0.285898L0.467601 0.170898H4.80932C5.41901 0.170898 5.9659 0.584386 6.10326 1.2945L7.26528 7.57509L10.3708 0.170898H12.9863ZM24.4695 6.48315C24.4849 4.10384 21.1311 3.96592 21.162 2.87397C21.1723 2.53489 21.5026 2.17255 22.3023 2.04611C22.7048 1.98305 23.7781 1.93693 24.4798 2.25877L24.9081 0.26291C24.3353 0.0560117 23.5975 0 22.6841 0C19.9338 0 18.0195 1.48897 18.004 3.6096C17.9833 5.37972 19.5776 6.36821 20.7648 6.94292C21.9721 7.52913 22.3797 7.90844 22.3746 8.44867C22.3642 9.27626 21.3633 9.64408 20.4449 9.65557C19.0621 9.67856 18.2568 9.28775 17.6221 8.9889L17.1835 11.0579C17.7407 11.3108 18.7732 11.5292 19.9238 11.5407C22.7719 11.5407 24.6243 10.1153 24.6449 7.92005V6.48315H24.4695ZM31.6242 0.170898H29.3589C28.6416 0.170898 28.0895 0.383542 27.816 1.04163L23.793 10.6096H26.7032L27.2811 8.9889H30.7317L31.0516 10.6096H33.7295L31.6242 0.170898ZM28.0844 6.75902L29.5395 2.5898L30.3602 6.75902H28.0844ZM16.3424 0.170898L14.072 10.6096H16.6365L18.9069 0.170898H16.3424Z" fill="#1A1F71"></path>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-gray-900 dark:text-white">Visa ending in 4242</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Expires 12/25</span>
                </div>
              </div>
              <button className="text-primary font-semibold text-sm hover:underline">
                Update
              </button>
            </div>
          </section>

          {/* Actions */}
          <section>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 px-1">Subscription Options</h3>
            <div className="flex flex-col rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-white/5 divide-y divide-gray-100 dark:divide-white/5 overflow-hidden shadow-sm">
              <button className="flex items-center justify-between p-4 w-full text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">Switch to Monthly Plan</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-600 dark:group-hover:text-white transition-colors">chevron_right</span>
              </button>
              <button className="flex items-center justify-between p-4 w-full text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-300">
                    <span className="material-symbols-outlined text-lg">receipt_long</span>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">Billing History</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-600 dark:group-hover:text-white transition-colors">chevron_right</span>
              </button>
              <button className="flex items-center justify-between p-4 w-full text-left hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-full bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <span className="material-symbols-outlined text-lg">restore</span>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">Restore Purchases</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 group-hover:text-gray-600 dark:group-hover:text-white transition-colors">chevron_right</span>
              </button>
            </div>
          </section>

          {/* Destructive Action */}
          <section className="flex flex-col items-center gap-4 pt-4">
            <button className="text-red-500 dark:text-red-400 font-medium text-sm px-4 py-2 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
              Cancel Subscription
            </button>
            <div className="text-center px-4">
              <p className="text-xs text-gray-400 dark:text-gray-600 leading-relaxed">
                By canceling, your subscription will remain active until the end of the current billing period on Nov 24, 2024.
              </p>
              <div className="flex justify-center gap-4 mt-3">
                <a href="#" className="text-xs text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-300">Privacy Policy</a>
                <span className="text-xs text-gray-600">•</span>
                <a href="#" className="text-xs text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-gray-300">Terms of Service</a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Subscription;
