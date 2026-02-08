import React from 'react';

const Share = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Mobile Container */}
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col overflow-y-auto bg-background-light dark:bg-background-dark shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 pt-6 pb-2 sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-slate-800 dark:text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center justify-end">
            <button className="text-primary hover:text-primary/80 text-base font-bold leading-normal tracking-[0.015em] shrink-0 transition-colors">
              Done
            </button>
          </div>
        </div>

        {/* Main Content Scroll Area */}
        <div className="flex-1 flex flex-col px-5 pb-8">
          {/* Hero Title */}
          <div className="py-4 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Lookin' good! ✨
            </h1>
            <p className="text-slate-500 dark:text-[#ad9db9] text-sm mt-1">Your masterpiece is ready to share.</p>
          </div>

          {/* Image Preview Card */}
          <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden shadow-2xl ring-1 ring-black/5 dark:ring-white/10 group">
            {/* Main Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              data-alt="Portrait of a woman with artistic face editing filters applied"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCreHPQJrJUj2xKpdNRyvUIv7lduVagVIi0S7SC0AllCWNp8X9H0dtYLUCuJTaPwN0-k45zj-LpCEU86eCXLPYcO-OJTuYeWOiKHs9fWjB_D3VTamtHzJWzVJz-KCn4XV7B8M1cKTiJo42Zk9RDysskFZar6GlN89gXkHwYoBU07Z-v1iMlHb2eZ542H8Xbs4flMYT6mvOIAaXco7ssnjeUEFXhCIGu8hAZ4TcyHozh8Vrvs3f8wAt9icgHQIUxKVmWPJC5jIncg6o')" }}
            >
            </div>
            {/* Watermark Overlay (Simulated) */}
            <div className="absolute bottom-4 right-4 opacity-70 pointer-events-none">
              <span className="text-[10px] font-bold text-white/50 tracking-widest uppercase bg-black/20 px-2 py-1 rounded backdrop-blur-sm">AI Face Edit</span>
            </div>
            {/* Floating PRO Upsell */}
            <div className="absolute top-4 right-4">
              <button className="flex items-center gap-1.5 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10 shadow-lg transition-all active:scale-95 group/btn">
                <span className="material-symbols-outlined text-yellow-400 text-[18px]">crown</span>
                <span className="text-xs font-semibold pr-1">Remove Watermark</span>
              </button>
            </div>
          </div>

          {/* Action Buttons Area */}
          <div className="mt-8 flex flex-col gap-4">
            {/* Primary Save Button */}
            <button className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all active:scale-[0.98]">
              <div className="absolute inset-0 pro-gradient opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center gap-2">
                <span className="material-symbols-outlined text-[24px]">download</span>
                <span className="text-lg font-bold tracking-wide">Save to Gallery</span>
              </div>
            </button>
            {/* Social Share Grid */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <p className="text-slate-500 dark:text-[#ad9db9] text-sm font-medium">Share directly to</p>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {/* Instagram */}
                <button className="flex flex-col items-center gap-2 group">
                  <div className="size-14 rounded-full bg-slate-200 dark:bg-[#322839] flex items-center justify-center text-slate-700 dark:text-white group-hover:scale-110 group-hover:bg-pink-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">photo_camera</span>
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Instagram</span>
                </button>
                {/* WhatsApp */}
                <button className="flex flex-col items-center gap-2 group">
                  <div className="size-14 rounded-full bg-slate-200 dark:bg-[#322839] flex items-center justify-center text-slate-700 dark:text-white group-hover:scale-110 group-hover:bg-green-500 group-hover:text-white transition-all duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">chat</span>
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">WhatsApp</span>
                </button>
                {/* TikTok */}
                <button className="flex flex-col items-center gap-2 group">
                  <div className="size-14 rounded-full bg-slate-200 dark:bg-[#322839] flex items-center justify-center text-slate-700 dark:text-white group-hover:scale-110 group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">music_note</span>
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">TikTok</span>
                </button>
                {/* More */}
                <button className="flex flex-col items-center gap-2 group">
                  <div className="size-14 rounded-full bg-slate-200 dark:bg-[#322839] flex items-center justify-center text-slate-700 dark:text-white group-hover:scale-110 group-hover:bg-slate-300 dark:group-hover:bg-[#4a3b55] transition-all duration-300 shadow-sm">
                    <span className="material-symbols-outlined text-[28px]">ios_share</span>
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">More</span>
                </button>
              </div>
            </div>
            {/* Footer Pro Link */}
            <div className="mt-6 text-center">
              <button className="text-sm font-medium text-slate-400 dark:text-slate-500 hover:text-primary dark:hover:text-primary transition-colors flex items-center justify-center gap-1 mx-auto">
                <span className="material-symbols-outlined text-[16px]">edit</span>
                Start New Edit
              </button>
            </div>
          </div>
          {/* Pro Upsell Bottom Sheet Teaser (Optional Visual Element) */}
          <div className="mt-8 rounded-xl bg-gradient-to-r from-indigo-500/10 to-primary/10 border border-primary/20 p-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-[18px]">diamond</span>
                Unlock Pro Features
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Export in 4K & Remove Ads</span>
            </div>
            <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-full hover:opacity-90 transition-opacity">
              Go Pro
            </button>
          </div>
        </div>
        {/* Safe Area Spacer for iOS Home Indicator */}
        <div className="h-6 w-full"></div>
      </div>
    </div>
  );
};

export default Share;
