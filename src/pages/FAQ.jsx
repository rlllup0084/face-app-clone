import React from 'react';

const FAQ = () => {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased selection:bg-primary selection:text-white min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-4 pb-2 bg-background-light dark:bg-background-dark sticky top-0 z-10">
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Help & Support</h1>
        </header>

        {/* Search Section */}
        <div className="px-4 py-4">
          <div className="group flex items-center w-full rounded-full bg-white dark:bg-surface-dark px-4 py-3 shadow-sm border border-transparent focus-within:border-primary/50 transition-all">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary mr-3">search</span>
            <input
              type="text"
              className="bg-transparent border-none focus:ring-0 p-0 w-full text-base placeholder-slate-400 dark:placeholder-slate-500 text-slate-900 dark:text-white"
              placeholder="Search for help..."
            />
          </div>
        </div>

        {/* FAQ Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
          <h2 className="px-5 pb-3 pt-4 text-xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-3 px-4">
            {/* FAQ Item 1 */}
            <details className="group rounded-2xl bg-white dark:bg-surface-dark overflow-hidden transition-all duration-300 open:pb-4 shadow-sm border border-slate-100 dark:border-white/5">
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 list-none [&::-webkit-details-marker]:hidden">
                <div className="flex items-center gap-3">
                  <span className="text-base font-medium leading-normal text-slate-900 dark:text-white group-hover:text-primary transition-colors">How to restore Pro?</span>
                  <span className="bg-gradient-to-r from-primary to-purple-500 text-[10px] font-bold text-white px-2 py-0.5 rounded-full uppercase tracking-wider">PRO</span>
                </div>
                <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:-rotate-180">expand_more</span>
              </summary>
              <div className="px-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>To restore your Pro purchase, go to Settings within the app and tap "Restore Purchases". Ensure you are logged in with the same Apple ID used for the original purchase.</p>
              </div>
            </details>
            {/* FAQ Item 2 */}
            <details className="group rounded-2xl bg-white dark:bg-surface-dark overflow-hidden transition-all duration-300 open:pb-4 shadow-sm border border-slate-100 dark:border-white/5">
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-medium leading-normal text-slate-900 dark:text-white group-hover:text-primary transition-colors">Why is my photo blurry?</span>
                <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:-rotate-180">expand_more</span>
              </summary>
              <div className="px-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>Blurry photos can occur if the original image resolution is too low. For best results, use photos that are clear and well-lit. Our AI upscaling feature (Pro only) can also help enhance clarity.</p>
              </div>
            </details>
            {/* FAQ Item 3 */}
            <details className="group rounded-2xl bg-white dark:bg-surface-dark overflow-hidden transition-all duration-300 open:pb-4 shadow-sm border border-slate-100 dark:border-white/5">
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-medium leading-normal text-slate-900 dark:text-white group-hover:text-primary transition-colors">How to cancel subscription?</span>
                <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:-rotate-180">expand_more</span>
              </summary>
              <div className="px-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>Subscriptions are managed by Apple. To cancel, go to your iPhone Settings &gt; [Your Name] &gt; Subscriptions, find our app, and tap "Cancel Subscription".</p>
              </div>
            </details>
            {/* FAQ Item 4 */}
            <details className="group rounded-2xl bg-white dark:bg-surface-dark overflow-hidden transition-all duration-300 open:pb-4 shadow-sm border border-slate-100 dark:border-white/5">
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-medium leading-normal text-slate-900 dark:text-white group-hover:text-primary transition-colors">Can I use photos from the internet?</span>
                <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:-rotate-180">expand_more</span>
              </summary>
              <div className="px-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>Yes, you can use any photo saved to your camera roll. However, please respect copyright laws and only edit photos you have the right to use.</p>
              </div>
            </details>
            {/* FAQ Item 5 */}
            <details className="group rounded-2xl bg-white dark:bg-surface-dark overflow-hidden transition-all duration-300 open:pb-4 shadow-sm border border-slate-100 dark:border-white/5">
              <summary className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-medium leading-normal text-slate-900 dark:text-white group-hover:text-primary transition-colors">How do I save edits without watermarks?</span>
                <span className="material-symbols-outlined text-slate-400 transition-transform duration-300 group-open:-rotate-180">expand_more</span>
              </summary>
              <div className="px-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                <p>Watermark removal is a feature available exclusively to Pro users. Once subscribed, all future saves will be watermark-free automatically.</p>
              </div>
            </details>
          </div>
        </div>

        {/* Sticky Bottom Actions */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12">
          <div className="flex flex-col gap-4 max-w-md mx-auto">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="h-px w-8 bg-slate-300 dark:bg-slate-700"></span>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Still need help?</span>
              <span className="h-px w-8 bg-slate-300 dark:bg-slate-700"></span>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-primary/40 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
              <span className="text-base font-bold">Chat with us</span>
            </button>
            <button className="flex w-full items-center justify-center gap-2 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 py-4 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px]">mail</span>
              <span className="text-base font-bold">Email Support</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
