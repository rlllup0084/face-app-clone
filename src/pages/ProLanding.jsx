import React from 'react';

const ProLanding = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-center font-display antialiased selection:bg-primary selection:text-white">
      {/* Main Container: Mobile Form Factor */}
      <main className="relative w-full max-w-md h-full min-h-screen flex flex-col bg-background-light dark:bg-background-dark overflow-hidden shadow-2xl mx-auto">
        {/* Background Ambient Glow */}
        <div className="absolute top-[-10%] left-[-20%] w-[150%] h-[60%] rounded-full bg-primary/20 blur-[120px] pointer-events-none z-0"></div>
        {/* Close Button */}
        <div className="absolute top-6 left-6 z-20">
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-black/20 backdrop-blur-md text-white/70 hover:bg-black/40 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        {/* Restore Button */}
        <div className="absolute top-6 right-6 z-20">
          <button className="text-xs font-medium text-white/60 hover:text-white transition-colors tracking-wide uppercase">
            Restore
          </button>
        </div>

        {/* Content Area */}
        <div className="relative z-10 flex-1 flex flex-col px-6 pt-20 pb-8 overflow-y-auto no-scrollbar">
          {/* Hero Image / Badge */}
          <div className="flex flex-col items-center mb-8">
            {/* Glossy PRO Badge */}
            <div className="glossy-badge px-6 py-2 rounded-full mb-6 flex items-center gap-2 animate-fade-in-down">
              <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
              <span className="text-sm font-bold tracking-widest text-white uppercase">PRO Access</span>
            </div>
            {/* Main Hero Visual */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/5 mb-6 group">
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10 opacity-80"></div>
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Abstract futuristic gradient waves in purple and dark tones"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA0UzC6lypEg4xK09-ctc_6tHFysBfM2NM9dN2rEx_78T7Zu_Om4mS5V99mwSNWBDJLZ3zoahqXky2R2xfuGaSatGvQjifomPjMrYeexLaxpuf85jIXMwwr4lER4gTuFoUFFG2nSdmbQmZNbvfH3REg40tR2tZWWIYIovNLei8l2hp5ecSV3fwNWSTV09ip3DMC9LyBpj_kAxPLC8iL6910BgqCo-uvIreHBHLMQ85S-tO-OQR984TKzfQ_v937xYgel4kBhy65Tys')" }}
              ></div>
              <div className="absolute bottom-4 left-4 z-20">
                <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-green-400 text-xs">auto_fix_high</span>
                  <span className="text-[10px] font-semibold text-white/90 uppercase tracking-wider">AI Enhanced</span>
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-center leading-tight mb-2">
              <span className="pro-gradient-text">Unlock Your Best Self</span>
            </h1>
            <p className="text-white/60 text-center text-sm md:text-base max-w-[80%] mx-auto">
              Transform photos with limitless AI power. No restrictions, pure creativity.
            </p>
          </div>

          {/* Features List */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-4 bg-surface-dark/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5 hover:bg-surface-dark transition-colors group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">water_drop</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Remove Watermarks</h3>
                <p className="text-white/40 text-xs">Clean, professional exports instantly</p>
              </div>
              <div className="ml-auto">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-surface-dark/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5 hover:bg-surface-dark transition-colors group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">hd</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Ultra HD 4K Export</h3>
                <p className="text-white/40 text-xs">Crystal clear quality for print & social</p>
              </div>
              <div className="ml-auto">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-surface-dark/50 backdrop-blur-sm p-4 rounded-2xl border border-white/5 hover:bg-surface-dark transition-colors group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">auto_fix</span>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">100+ Exclusive Filters</h3>
                <p className="text-white/40 text-xs">Premium AI styles updated weekly</p>
              </div>
              <div className="ml-auto">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer / Pricing */}
        <div className="relative z-20 bg-background-dark/90 backdrop-blur-xl border-t border-white/5 p-6 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          {/* Pricing Toggle */}
          <div className="flex bg-surface-dark p-1.5 rounded-full mb-6 relative">
            {/* Highlight Slider */}
            {/* Assuming Yearly is selected by default */}
            <div className="absolute right-1.5 top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-primary rounded-full shadow-lg z-0"></div>
            <label className="flex-1 text-center py-3 z-10 cursor-pointer text-white/60 hover:text-white transition-colors">
              <input type="radio" name="plan" value="monthly" className="hidden peer" />
              <div className="flex flex-col items-center justify-center h-full">
                <span className="text-xs font-bold uppercase tracking-wider">Monthly</span>
                <span className="text-[10px] opacity-70">$4.99/mo</span>
              </div>
            </label>
            <label className="flex-1 text-center py-3 z-10 cursor-pointer text-white">
              <input type="radio" name="plan" value="yearly" className="hidden peer" defaultChecked />
              <div className="flex flex-col items-center justify-center h-full">
                <span className="text-xs font-bold uppercase tracking-wider">Yearly</span>
                <span className="text-[10px] opacity-90">$29.99/yr</span>
              </div>
            </label>
            {/* Savings Badge */}
            <div className="absolute -top-3 right-4 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-20 border border-white/20">
              SAVE 50%
            </div>
          </div>
          {/* CTA Button */}
          <button className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-full shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex flex-col items-center justify-center gap-0.5 group mb-4">
            <span className="text-lg">Start Free Trial</span>
            <span className="text-[10px] font-normal opacity-80 group-hover:opacity-100">Then $29.99/year. Cancel anytime.</span>
          </button>
          {/* Legal Footer */}
          <div className="flex justify-center gap-6 text-[10px] text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProLanding;
