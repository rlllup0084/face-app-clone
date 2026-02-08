import React from 'react';

const Comparison = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Mobile Container */}
      <div className="relative w-full h-screen max-w-md mx-auto bg-black overflow-hidden flex flex-col shadow-2xl">
        {/* Background Image Container (The 'Before' Image) */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          data-alt="Original portrait photo of a woman looking at the camera"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUd6qqeHJkItoGFRluchMkYSTu06A2771BZUqODeyTXBXfPIlZPkfWzjc7UEuio6yk6W4H3blYjxxydUaoLrXOpM6WZJ887G-zUCG2Xr41zwufJ_82zclvNtfW7F0Ajx9xOGNtwhcczJ25f0CDNAzs85FFn4Cs9BUHcdnjCyYeVKsdFsBSGt5MAc7Co-Qcpz6-exktVVaitRktm8USITiv3N_1Y1Ag0RQG2T6h2ZiqyvIiYbfsKAfQtUFvRPg5JTCpa5NmPiw2ZvE')" }}
        >
          {/* Badge for Before */}
          <div className="absolute bottom-32 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 z-10">
            <span className="text-white/80 text-xs font-semibold uppercase tracking-wider">Before</span>
          </div>
        </div>

        {/* Foreground Image Container (The 'After' Image) - clipped to show 50% */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center comparison-clip-path"
          data-alt="Edited portrait photo of the same woman with enhanced lighting and smoother skin"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD012xVzusxaGPM1V4Jo6oZ8o3SNBs0WU_yHTvxqV8SGBatn5jvlSYUKS-GxfjTqJG6PPDMyA1gNlnVJgzdXZpjRSkb9AwkZtvfPYAelz1_V7YLw4V8as2ZU7fyMdHQ6L7oSqBMJd-S3G5yIO2kzZkGBdo5-FLliX9Nv9CYgKF94YpV-tAZdmU-jRLrRhOsfMYCQi805-gPJKgDwmyhztNV-nZo-tqZWhfOPeu9X8qHC0UcSxogSPQVQlEzTS-BCn6A2PA-bRmi7NU')" }}
        >
          {/* Badge for After */}
          <div className="absolute bottom-32 right-4 px-3 py-1 bg-primary/80 backdrop-blur-md rounded-full border border-white/10 z-10">
            <span className="text-white text-xs font-semibold uppercase tracking-wider">After</span>
          </div>
        </div>

        {/* Slider Handle Overlay */}
        <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 flex items-center justify-center cursor-ew-resize">
          {/* Circular Grabber */}
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-full shadow-glow border-2 border-white text-white">
            <span className="material-symbols-outlined text-lg" style={{ fontSize: "20px", transform: "rotate(90deg)" }}>unfold_more</span>
          </div>
        </div>

        {/* Top Navigation Bar (Gradient Overlay) */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-12 bg-gradient-to-b from-black/80 to-transparent z-30 flex items-center justify-between">
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors border border-white/10">
            <span className="material-symbols-outlined">close</span>
          </button>
          <button className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold text-sm shadow-lg shadow-primary/30 transition-all flex items-center gap-2">
            <span>Save</span>
            <span className="material-symbols-outlined text-sm">check</span>
          </button>
        </div>

        {/* Context Hint */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-12 pointer-events-none opacity-0 animate-[pulse_3s_ease-in-out_infinite]">
          <div className="flex items-center gap-2 bg-black/50 px-3 py-1 rounded-lg backdrop-blur text-white text-xs">
            <span className="material-symbols-outlined text-sm">drag_indicator</span>
            Drag to compare
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#151118]/90 backdrop-blur-xl border-t border-white/10 pb-8 pt-4 px-6 z-30 rounded-t-xl">
          <div className="flex items-center justify-between gap-4 max-w-sm mx-auto">
            {/* Share Button */}
            <button className="flex flex-col items-center justify-center gap-1 group w-16">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined">share</span>
              </div>
              <span className="text-[10px] font-medium text-white/50 group-hover:text-white transition-colors">Share</span>
            </button>
            {/* Re-edit Button (Prominent) */}
            <button className="flex flex-col items-center justify-center gap-1 group relative -top-6">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shadow-glow hover:scale-105 transition-transform border-4 border-[#151118]">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>edit</span>
              </div>
              <span className="text-xs font-medium text-white group-hover:text-primary transition-colors">Re-edit</span>
            </button>
            {/* Download Button */}
            <button className="flex flex-col items-center justify-center gap-1 group w-16">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined">download</span>
              </div>
              <span className="text-[10px] font-medium text-white/50 group-hover:text-white transition-colors">Download</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
