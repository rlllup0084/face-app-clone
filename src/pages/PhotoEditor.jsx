import React from 'react';

const PhotoEditor = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col antialiased selection:bg-primary selection:text-white overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-2 z-10 bg-transparent absolute top-0 w-full lg:static lg:bg-background-light lg:dark:bg-background-dark">
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition hover:bg-black/40 lg:bg-slate-200 lg:text-slate-900 lg:dark:bg-slate-800 lg:dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition hover:bg-black/40 lg:bg-slate-200 lg:text-slate-900 lg:dark:bg-slate-800 lg:dark:text-white">
            <span className="material-symbols-outlined">undo</span>
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition hover:bg-black/40 lg:bg-slate-200 lg:text-slate-900 lg:dark:bg-slate-800 lg:dark:text-white">
            <span className="material-symbols-outlined">redo</span>
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 transition hover:bg-primary/90">
            <span className="material-symbols-outlined">ios_share</span>
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className="relative flex-1 flex flex-col items-center justify-center w-full h-full overflow-hidden">
        {/* Image Container */}
        <div className="relative w-full h-full lg:h-auto lg:aspect-[3/4] lg:max-w-md lg:rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5nAbCvne49hoYP0jJpYM-fuXOIb30Vw6V1Qe0OThdPaFtXryIlw_ASKn9xB2mGsXx9Tsq8BSTNNXcko6iYZE9wGBlQCHWqN5oA4r7oabLU7PcwXi-JPDi1vRAd_9yOu160tgRnK3LTXhwIiBaPjPX7MYQfsaIi0YF2FfmZ0JrEYXtvVOVYcxzDw7TF5Is07qTHdKyP3tiCjq1Bf9eC7xDN13qc0ItuKrbetafY6C8-rah_zRKrbeYCyPcb1XaGltrKAOjCBag4Ic"
            alt="Portrait of a woman"
            className="h-full w-full object-cover"
            data-alt="Young woman portrait looking straight"
          />
          {/* Before/After Toggle */}
          <button className="absolute bottom-6 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/20 shadow-lg active:scale-95 transition-transform">
            <span className="material-symbols-outlined filled text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>compare</span>
          </button>
          {/* Face Detection Overlay (Decorative) */}
          <div className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 hover:opacity-100">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-60 border border-primary/30 rounded-[4rem]"></div>
            <div className="absolute top-[38%] left-[42%] w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#9213ec]"></div>
            <div className="absolute top-[38%] right-[42%] w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_#9213ec]"></div>
            <div className="absolute bottom-[40%] left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/50 rounded-full blur-[1px]"></div>
          </div>
        </div>
      </main>

      {/* Bottom Controls Panel */}
      <section className="w-full bg-background-light dark:bg-background-dark pt-2 pb-6 rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] z-20 flex flex-col gap-4">
        {/* Filter Sub-Menu (Secondary Navigation) */}
        <div className="w-full overflow-x-auto no-scrollbar px-4 pb-2">
          <div className="flex gap-4 min-w-max mx-auto justify-center md:justify-start">
            {/* Preset 1 (Active) */}
            <button className="group flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-primary p-0.5">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdxkWR4MHurfElyJSqlv0YSZs57aU9JjYN3MlSOU6ehpHbrOK2kQZawbNXt6_sDB3PaBiYVXtHWywo-hBGLHa6wM3vamDrEyjDTZ2fq4e3TZwdRinS_MxMZrriYAlNArzetWOADfnlkf1pHgsygTXeLSGv_LaRf8mMpX303FchsI5RC5dqfi4Qen_bi6BWqioLc-1dt6WDOh746eXpFGnXk_-MzzL153yGgoLWfeMGx6SNH0_kYLNJnDr0whpjr4u6Ftkp2CxWCwc"
                  alt="Filter preview Original"
                  className="h-full w-full rounded-full object-cover"
                  data-alt="Small thumbnail of a man's face"
                />
              </div>
              <span className="text-xs font-medium text-primary">Original</span>
            </button>
            {/* Preset 2 */}
            <button className="group flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-transparent hover:border-primary/50 transition-colors p-0.5">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBHbPA7y_sCOrYFKlAWZewO4axMyne6UQh7WoaxR7kwYfUubJy0Rbzemmrlv-K29zxej_zrGcpEMPTvHz6YXtnzTSw7cCF1WSvVlJV1ajV7UrmaQ8Flg-5bj1aP2wrdB4B5MWmgqT1lbe5NsB6arZRE1nKDBmK5uV36dkVxRg48dWwVUgCEuYFWI_5poWNdwBeEorUayI-8L-sNNW-1c16VH1JVgBdZjtTGmJdhtR09v_X0FU38ZaRt6DYUexVj3K2nqRuCXakvHw"
                  alt="Filter preview Hollywood"
                  className="h-full w-full rounded-full object-cover opacity-80 group-hover:opacity-100"
                  data-alt="Small thumbnail of a man's face with high contrast"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                  <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100">auto_awesome</span>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-primary">Hollywood</span>
            </button>
            {/* Preset 3 */}
            <button className="group flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-transparent hover:border-primary/50 transition-colors p-0.5">
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 mix-blend-overlay z-10"></div>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_ePWLXLcw3Hvpl1zLW0mrbZVqpvqgD5AIquP6JY8CIz0cePlrfWWFWU8K9OkUOfxMP-ee_JsEgIf9ItDHsr46Eg7oN_f5uYtS4B3ys66-0wUgT0w1rEn_Ex6rESUxjgskh4l_WwH47_AIN7lqJ7EfQEFT1r-idzy7CS5dLeLgBH8BVrMknRLNgCI7WqUewnQl4vz2cZdmCIbtPcAmkkfxxJViKAdsd3DAvXA2qKVYgpHB0cNwyd2Ll6DeP7dNpwAynmUJd6xMjQQ"
                  alt="Filter preview Silk"
                  className="h-full w-full rounded-full object-cover opacity-80 group-hover:opacity-100"
                  data-alt="Small thumbnail of a man's face soft focus"
                />
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-primary">Silk</span>
            </button>
            {/* Preset 4 */}
            <button className="group flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-transparent hover:border-primary/50 transition-colors p-0.5">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEYddbdsGsJBr66GJ-gcqpkcTFtorBlci73gZxoE2JwcTUoxs7SmYVmNnL4jSJW2Y0gnjcvA8tonOFuVPVIouIyMBgablUMf_96kZY0C9vOpzS0WEbOWaAeWh5NkcG1PGBat7sXNJbEByxqbxqQvKyMrXsCqRsxt4XmozaZzIJjp4z8O0VL1IBwl-INE-H3nGrJ-iTqCZBHdYTegLXfUT1FDVPJ-Elg3zQzHWxMi250ZItrnIn4UIsvYWmjKNsiXs2g7V-OXLWg4k"
                  alt="Filter preview Kiss"
                  className="h-full w-full rounded-full object-cover opacity-80 group-hover:opacity-100"
                  data-alt="Small thumbnail of a woman's face warm tone"
                />
                <div className="absolute top-0 right-0 p-1">
                  <div className="w-3 h-3 bg-primary rounded-full border border-background-dark"></div>
                </div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-primary">Kiss</span>
            </button>
            {/* Preset 5 */}
            <button className="group flex flex-col items-center gap-2">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-transparent hover:border-primary/50 transition-colors p-0.5">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXZ3ydC37Lexd-lBKjS_ln2cV4KsLDFUZvHAQW_FWwPJJFGLqwIyPFBIucA2xtCJwcXZPn9kubkPhcq5TF4PFr3HmDyJezk29fmtZh49fqHIcFfhzZknpac3Mw8s1DN2V7teMRhjlVeO2-tTdVMLvtw1qSQiPS4xOZiK4mZwDwGV85ioebqES9cSMZtefUbwk5K4Ax6AimDQHszzdUtVOrmRaP6ALJoGJVshH-7aL4f1Cucd2TmsThsxVucTAs-HIyX1gzAN8rTsE"
                  alt="Filter preview Cute"
                  className="h-full w-full rounded-full object-cover opacity-80 group-hover:opacity-100"
                  data-alt="Small thumbnail of a person smiling"
                />
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-primary">Cute</span>
            </button>
          </div>
        </div>

        {/* Divider / Slider Area */}
        <div className="@container w-full px-6">
          <div className="relative flex w-full flex-col items-start justify-between gap-3 @[480px]:flex-row @[480px]:items-center">
            <div className="flex w-full shrink-[3] items-center justify-between">
              <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Intensity</p>
              <p className="text-primary text-sm font-bold @[480px]:hidden">4</p>
            </div>
            <div className="flex h-8 w-full items-center gap-4">
              <div className="relative flex h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-700">
                <div className="h-full w-[65%] rounded-full bg-primary shadow-[0_0_10px_#9213ec]"></div>
                <div className="absolute left-[65%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-primary bg-background-light dark:bg-background-dark shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
              </div>
              <p className="text-primary text-sm font-bold hidden @[480px]:block">4</p>
            </div>
          </div>
        </div>

        {/* Main Categories (Primary Navigation) */}
        <div className="w-full overflow-x-auto no-scrollbar px-2">
          <div className="flex gap-2 min-w-max mx-auto">
            {/* Category: Impression */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 py-1 text-slate-900 dark:text-white transition-all hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
              <span className="text-sm font-semibold">Impression</span>
            </button>
            {/* Category: Hairstyles (Active) */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary px-5 py-1 text-white shadow-lg shadow-primary/30 transition-all active:scale-95">
              <span className="material-symbols-outlined text-[20px] filled" style={{ fontVariationSettings: "'FILL' 1" }}>face_3</span>
              <span className="text-sm font-bold">Hairstyles</span>
            </button>
            {/* Category: Beards */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 py-1 text-slate-900 dark:text-white transition-all hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95">
              <span className="material-symbols-outlined text-[20px]">face_6</span>
              <span className="text-sm font-semibold">Beards</span>
            </button>
            {/* Category: Age */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 py-1 text-slate-900 dark:text-white transition-all hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95">
              <span className="material-symbols-outlined text-[20px]">hourglass_empty</span>
              <span className="text-sm font-semibold">Age</span>
            </button>
            {/* Category: Skin */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 py-1 text-slate-900 dark:text-white transition-all hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95">
              <span className="material-symbols-outlined text-[20px]">opacity</span>
              <span className="text-sm font-semibold">Skin</span>
            </button>
            {/* Category: Glasses */}
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 py-1 text-slate-900 dark:text-white transition-all hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95">
              <span className="material-symbols-outlined text-[20px]">eyeglasses</span>
              <span className="text-sm font-semibold">Glasses</span>
            </button>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-2 flex items-center justify-between px-6 pb-4 pt-2">
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 transition hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400">
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="text-xs text-slate-400 font-medium">Use two fingers to zoom</div>
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 transition hover:bg-primary/90 hover:scale-105 active:scale-95">
            <span className="material-symbols-outlined">check</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default PhotoEditor;
