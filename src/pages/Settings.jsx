import React from 'react';

const Settings = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-start text-slate-900 dark:text-white">
      <div className="w-full max-w-md mx-auto min-h-screen flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between p-6 pb-2 pt-12 sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md">
          <button className="flex items-center justify-center p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[28px]">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold tracking-tight">Settings</h1>
          <div className="w-10"></div> {/* Spacer for alignment */}
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 py-4 space-y-6 overflow-y-auto pb-12">
          {/* Account Section */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-white/5 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="relative shrink-0">
              <div
                className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 bg-cover bg-center ring-2 ring-primary/20"
                data-alt="Portrait of a young woman with a neutral expression"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAQY82XAo8dUaviwPNAhO4RgUJ17X0lohdnWimpqDWKIz2wEq1aJOtqYJAWoJPwHQsKO51QyGkdjiRVSh3rsP9afbInP4UGjPH7hZtABDflHr5Nhu8C7u2LqYMzs2WfCh254N2tOBOyj066mNzyHIghYXVlriN3FR-71SmD44kgdViSNEDs7fELng5OfcNSpEckwpDLFIbQVv4PfhLM3BYVp0lq6_O3x6aDcOOhskTwBYSyEo7u-ai-ovRQc6zip86Jeh9970Fx1mE')" }}
              >
              </div>
              <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1 border-2 border-white dark:border-surface-dark flex items-center justify-center">
                <span className="material-symbols-outlined text-[14px]">edit</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold leading-tight truncate">Alex Johnson</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">alex.johnson@example.com</p>
            </div>
            <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">chevron_right</span>
          </div>

          {/* Subscription Banner */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-purple-600 p-[1px] shadow-lg shadow-primary/20">
            <div className="bg-surface-light dark:bg-[#251b2e] rounded-[11px] p-4 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary shrink-0">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-lg dark:text-white">Pro Access</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Manage your subscription</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary">chevron_right</span>
            </div>
            {/* Glow effect */}
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/30 blur-2xl rounded-full"></div>
          </div>

          {/* Settings Group: App Settings */}
          <div>
            <h3 className="px-2 pb-2 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">App Settings</h3>
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-white/5 divide-y divide-gray-100 dark:divide-white/5 overflow-hidden">
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-blue-500/10 text-blue-500">
                    <span className="material-symbols-outlined text-[20px]">language</span>
                  </div>
                  <span className="font-medium">Language</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">English</span>
                  <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
                </div>
              </div>
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-purple-500/10 text-purple-500">
                    <span className="material-symbols-outlined text-[20px]">dark_mode</span>
                  </div>
                  <span className="font-medium">Theme</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">System</span>
                  <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
                </div>
              </div>
              {/* Toggle Item */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-green-500/10 text-green-500">
                    <span className="material-symbols-outlined text-[20px]">hd</span>
                  </div>
                  <span className="font-medium">Save in HD</span>
                </div>
                {/* Toggle Switch */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Settings Group: Support */}
          <div>
            <h3 className="px-2 pb-2 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Support</h3>
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-white/5 divide-y divide-gray-100 dark:divide-white/5 overflow-hidden">
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-orange-500/10 text-orange-500">
                    <span className="material-symbols-outlined text-[20px]">help</span>
                  </div>
                  <span className="font-medium">Help Center</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
              </div>
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-teal-500/10 text-teal-500">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                  <span className="font-medium">Contact Us</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
              </div>
            </div>
          </div>

          {/* Settings Group: Legal */}
          <div>
            <h3 className="px-2 pb-2 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Legal</h3>
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-white/5 divide-y divide-gray-100 dark:divide-white/5 overflow-hidden">
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-gray-500/10 text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[20px]">verified_user</span>
                  </div>
                  <span className="font-medium">Privacy Policy</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
              </div>
              {/* Item */}
              <div className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer active:bg-gray-100 dark:active:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-gray-500/10 text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[20px]">description</span>
                  </div>
                  <span className="font-medium">Terms of Service</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500 text-[20px]">chevron_right</span>
              </div>
            </div>
          </div>

          {/* Logout & Version */}
          <div className="pt-4 pb-8 flex flex-col items-center gap-4">
            <button className="w-full bg-red-500/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 font-bold py-4 rounded-full hover:bg-red-500/20 dark:hover:bg-red-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">logout</span>
              Log Out
            </button>
            <p className="text-xs text-gray-400 dark:text-gray-600 font-medium">Version 1.0.2 (Build 240)</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
