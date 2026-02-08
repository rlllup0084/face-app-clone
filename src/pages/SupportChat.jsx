import React from 'react';

const SupportChat = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white h-screen flex flex-col overflow-hidden antialiased selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="flex-none bg-white dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-20 pt-safe-top">
        <div className="flex items-center justify-between px-4 py-3">
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div
                  className="w-8 h-8 rounded-full bg-cover bg-center border border-gray-200 dark:border-gray-700"
                  data-alt="Support agent Anna portrait"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCGe3QDM5hk5iUscF6-oUDOLu1C0CJzrlbpvbsBuRcgeoAvv0EBTRgLkcPdXkRvlv1RQcC5qpi1-cRTh2ix52eoeI-O9s5LbMccK_bJeohT9K1jk9Jpp3wQkbjax7dL3mqwax0pqQGgbk8FD7wm-VW0b24lDhZiq-AXWycNf8ku_pY1wETI74SrsbkmFzz-ShF-kC6mjSDr0_LAk9oQ7f66OHCgTrKu77Ft53sBeHzsIvlTGzt1Bp3vrbwqkPkEzAAi_3SF2RphmxA')" }}
                >
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-background-dark rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold leading-tight">Anna</span>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium leading-tight">Online</span>
              </div>
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-colors text-slate-600 dark:text-slate-300">
            <span className="material-symbols-outlined text-2xl">more_horiz</span>
          </button>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth bg-background-light dark:bg-background-dark relative">
        {/* Timestamp */}
        <div className="flex justify-center w-full">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-surface-dark px-3 py-1 rounded-full">Today</span>
        </div>

        {/* Agent Message */}
        <div className="flex items-end gap-3 max-w-[85%] group">
          <div
            className="w-8 h-8 rounded-full bg-cover bg-center shrink-0 border border-gray-200 dark:border-gray-700 shadow-sm"
            data-alt="Support agent Anna portrait small"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuACNLTM65OXimW_yrXK9ZSLk5k53vTU45nVVqWmL_fvzO3FZEaEoSPp2Fu8Qw0uUorfkPfEblSY9A_CBBEVPbZ8o_A_hH83YnsrXTk_aENyldo5dkchD4TcWOkkGhLnN6G2VRs5TVAfavcrXzIndH-k38RQwOAQMBJuUpsL-vAB3EaPsEzrHpQ6xkKqB7kn87A9R7g8Qu1xWyLSl9DLkJ0Q-jrcJGewU-u0MFJbCC2kXCuLSXivbMXt0F1lLBBt2OzWhzf9Dd7hEoc')" }}
          >
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-gray-500 dark:text-gray-400 ml-3">Anna • 10:23 AM</span>
            <div className="bg-white dark:bg-bubble-agent text-slate-800 dark:text-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm text-[15px] leading-relaxed">
              Hello! How can we help you improve your photos today?
            </div>
          </div>
        </div>

        {/* User Message */}
        <div className="flex items-end gap-3 max-w-[85%] ml-auto justify-end group">
          <div className="flex flex-col gap-1 items-end">
            <span className="text-[11px] text-gray-500 dark:text-gray-400 mr-3">10:24 AM</span>
            <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-br-sm shadow-md text-[15px] leading-relaxed">
              I'm having trouble with the age filter. It gets stuck loading.
            </div>
          </div>
          {/* User avatar */}
          <div
            className="w-8 h-8 rounded-full bg-cover bg-center shrink-0 border border-gray-200 dark:border-gray-700 shadow-sm"
            data-alt="User profile portrait"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgIjDljM8noUHsEorQFZ6YHBKulxpVqRZNURP-z0ckTdXHYQZ0iyWLS-Okm0LmyyZZXGUR6gfk1_mx55E-23UrQD6AOdeCtRQDgBDPkexhMCReJVTI2x4SeXrLIsveAcOMDl_SaiUdkKwVISLdC4PsFFPahuW7u03XYH6gDJZwEy3JSD1bFkZ2iUbL0XM6ZjQND9jVeG35WHiasRWsZ2qmx65ENoeC3qdJe-4b8oXjwhZBFR2wvO830of6_iwcbuXhHlU8D3BASyU')" }}
          >
          </div>
        </div>

        {/* Agent Message with Typing Indicator */}
        <div className="flex items-end gap-3 max-w-[85%] group">
          <div
            className="w-8 h-8 rounded-full bg-cover bg-center shrink-0 border border-gray-200 dark:border-gray-700 shadow-sm"
            data-alt="Support agent Anna portrait small"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQ_tPguYXRnMl2RrGu9kUZ4CLdyuzG3LL-Yhy24BRQfp4QxJNZ8SFxHsBk8xpSNWfi4zjn33v1qhA0Rr4y59NiIa8Tk6S1P9AWoJ0cTBWcj1ohL7-WOvzd7VGEhvqXEVZUz21UfVg0xyKY-pVv52ofUIkAwYHt8VfOnWo9WqDTRFzrL3VWDghMzllmhsZC6Z-ip3VCwdcE7G-Jj0pXdJFfZ-98S9BGcBGoYXFrExnysCCVcum8ZuHIgwzQSpUf5nzpN7yv2--3P_Y')" }}
          >
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-gray-500 dark:text-gray-400 ml-3">Anna • Just now</span>
            <div className="bg-white dark:bg-bubble-agent text-slate-800 dark:text-gray-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1 w-16">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>

        {/* Spacer for bottom area */}
        <div className="h-24"></div>
      </main>

      {/* Bottom Input Area */}
      <footer className="flex-none bg-white dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 z-20 pb-safe-bottom">
        {/* Quick Replies */}
        <div className="flex gap-2 overflow-x-auto px-4 py-3 no-scrollbar mask-linear-fade">
          <button className="flex-none px-4 py-1.5 bg-gray-100 dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium text-slate-700 dark:text-gray-300 rounded-full transition-colors whitespace-nowrap border border-gray-200 dark:border-gray-700">
            Filter not loading
          </button>
          <button className="flex-none px-4 py-1.5 bg-gray-100 dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium text-slate-700 dark:text-gray-300 rounded-full transition-colors whitespace-nowrap border border-gray-200 dark:border-gray-700">
            Subscription help
          </button>
          <button className="flex-none px-4 py-1.5 bg-gray-100 dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium text-slate-700 dark:text-gray-300 rounded-full transition-colors whitespace-nowrap border border-gray-200 dark:border-gray-700">
            Restore purchase
          </button>
          <button className="flex-none px-4 py-1.5 bg-gray-100 dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium text-slate-700 dark:text-gray-300 rounded-full transition-colors whitespace-nowrap border border-gray-200 dark:border-gray-700">
            Billing issue
          </button>
        </div>

        {/* Input Bar */}
        <div className="px-4 pb-4 pt-1 flex items-end gap-3">
          <button className="flex-none w-10 h-10 rounded-full bg-gray-100 dark:bg-surface-dark text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined">add</span>
          </button>
          <div className="flex-1 bg-gray-100 dark:bg-surface-dark rounded-[24px] flex items-center px-4 py-2 min-h-[48px] border border-transparent focus-within:border-primary/50 transition-colors">
            <input
              type="text"
              className="w-full bg-transparent border-none text-slate-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-0 p-0 text-[15px] font-normal resize-none"
              placeholder="Type a message..."
            />
            <button className="ml-2 text-gray-400 hover:text-yellow-500 transition-colors shrink-0">
              <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
            </button>
          </div>
          <button className="flex-none w-10 h-10 rounded-full bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/30 flex items-center justify-center shrink-0 transition-all active:scale-95">
            <span className="material-symbols-outlined text-[20px] ml-0.5">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default SupportChat;
