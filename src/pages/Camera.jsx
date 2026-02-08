import React from 'react';

const Camera = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display min-h-screen flex flex-col overflow-hidden relative">
      {/* Camera Viewfinder Background */}
      <div
        className="absolute inset-0 z-0 bg-gray-900 bg-center bg-cover bg-no-repeat"
        data-alt="Portrait of a woman looking at camera"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQ02lHqyeoMIBwtdcIt-2r2MEI8nEj6V18i0gTJvA9my2-tD1R6F1XVVD7UIiKj6lFF-ELnVqWLY6gD66nIyQc01p-4yqH_DK-lt0aP-CBR1frZP-1Nc2HXiLEbWQuPMRpWFS_rK6aQe07IGDdA35HY0lbAkjgIo_suDEZIq5uxssW3va7ff0UAd38Gtagw3TzY1inmh2FAtRSmxg7pu36wSYXMi3ohRhuZicLFw2SPveZ2cF62n_OCgBiiaiZ8aCYTMlus77gft8')" }}
      >
        {/* Overlay for UI readability */}
        <div className="absolute inset-0 camera-overlay-gradient"></div>
        {/* Focus Ring Simulation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/30 rounded-full opacity-50 pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-2 border-primary rounded-full opacity-80 pointer-events-none"></div>
      </div>

      {/* Top Controls Area */}
      <div className="relative z-10 w-full pt-12 pb-4 px-6 flex items-center justify-between">
        {/* Flash Control */}
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 transition-colors">
          <span className="material-symbols-outlined text-[20px]">flash_on</span>
        </button>
        {/* Ratio / Timer */}
        <div className="flex gap-4">
          <button className="flex items-center justify-center px-3 h-8 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold tracking-wide border border-white/10">
            3:4
          </button>
          <button className="flex items-center justify-center w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10">
            <span className="material-symbols-outlined text-[18px]">timer</span>
          </button>
        </div>
        {/* Settings */}
        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 transition-colors">
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
      </div>

      {/* Spacer to push controls down */}
      <div className="flex-1 relative z-10 flex flex-col items-center justify-center pointer-events-none">
        {/* Optional Toast / Tip */}
        <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/5 animate-fade-in-up">
          <p className="text-white/80 text-xs font-medium tracking-wide">AI Enhancement Active</p>
        </div>
      </div>

      {/* Bottom Controls Container */}
      <div className="relative z-20 w-full flex flex-col items-center pb-8 pt-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        {/* Mode Selector (Carousel) */}
        <div className="w-full overflow-x-auto no-scrollbar flex justify-center items-center gap-6 mb-6 px-4">
          <span className="text-white/50 text-sm font-medium tracking-wide cursor-pointer hover:text-white transition-colors">VIDEO</span>
          <span className="text-primary text-sm font-bold tracking-wide cursor-pointer relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-primary after:rounded-full">PHOTO</span>
          <span className="text-white/50 text-sm font-medium tracking-wide cursor-pointer hover:text-white transition-colors">PORTRAIT</span>
          <span className="text-white/50 text-sm font-medium tracking-wide cursor-pointer hover:text-white transition-colors">CINEMATIC</span>
        </div>

        {/* Main Action Row */}
        <div className="w-full flex items-center justify-between px-8 mb-6">
          {/* Gallery Shortcut */}
          <div className="flex-1 flex justify-start">
            <button className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-white/20 hover:border-white transition-colors group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfN6WymXDAAUfvIEysbYZwYhVatgXQgSqHmOW6p1-baaulGRQa27nOJjxZLKRqYwWXd3wnYoJiUk3jL5eRw_tfqlD8jgLbXfXcBJx_ztQwl6d85CV4lAlXQemp4_X_aOUhHqFrE6PjZfsX7nQRg1AB_kKxaJWrzc3j2_LPOhmgtCwTDnjBUI-Ecs4QY3dpElygojykwrYTuGprZ7nwElSwEbvGf_WSbeMe0hLVw2V195VkLzLtp33--8VC6TvHeU0UkptCAogWptQ"
                alt="Last taken photo thumbnail"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                data-alt="Thumbnail of last photo in gallery"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="material-symbols-outlined text-white text-[20px] drop-shadow-md">photo_library</span>
              </div>
            </button>
          </div>
          {/* Shutter Button */}
          <div className="flex-none relative">
            <div className="absolute inset-0 rounded-full bg-primary blur-md opacity-20"></div>
            <button className="relative w-20 h-20 rounded-full border-4 border-white flex items-center justify-center bg-transparent shutter-ring active:scale-95 transition-transform duration-100 group">
              <div className="w-[68px] h-[68px] rounded-full bg-white group-active:bg-primary transition-colors duration-200"></div>
            </button>
          </div>
          {/* Flip Camera */}
          <div className="flex-1 flex justify-end">
            <button className="flex items-center justify-center w-12 h-12 rounded-full bg-surface-dark/60 backdrop-blur-md text-white border border-white/10 hover:bg-surface-dark/80 transition-colors">
              <span className="material-symbols-outlined text-[24px]">cameraswitch</span>
            </button>
          </div>
        </div>

        {/* Tip Text */}
        <p className="text-white/60 text-xs font-normal tracking-wide text-center">Tap to focus, hold for video</p>

        {/* Bottom Navigation Tabs (App Navigation) */}
        <div className="w-full mt-6 border-t border-white/10 pt-4 px-6 flex justify-between items-center text-white/50">
          <button className="flex flex-col items-center gap-1 group">
            <span className="material-symbols-outlined text-[24px] group-hover:text-primary transition-colors">edit_square</span>
            <span className="text-[10px] font-medium group-hover:text-white transition-colors">Edit</span>
          </button>
          <button className="flex flex-col items-center gap-1 group text-primary">
            <span className="material-symbols-outlined text-[24px] fill-current">camera</span>
            <span className="text-[10px] font-medium text-white">Camera</span>
          </button>
          <button className="flex flex-col items-center gap-1 group">
            <span className="material-symbols-outlined text-[24px] group-hover:text-primary transition-colors">auto_awesome</span>
            <span className="text-[10px] font-medium group-hover:text-white transition-colors">AI FX</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Camera;
