import React from 'react';

const FilterPreview = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased h-screen w-full flex flex-col overflow-hidden text-slate-900 dark:text-white">
      {/* Top Navigation / Header */}
      <header className="flex-none flex items-center justify-between px-4 py-4 z-10 bg-transparent absolute top-0 left-0 w-full bg-gradient-to-b from-black/60 to-transparent">
        <button className="flex items-center justify-center p-2 rounded-full text-white hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-white text-lg font-bold tracking-wide drop-shadow-md">Age</h1>
        <button className="flex items-center justify-center p-2 rounded-full text-white hover:bg-white/10 transition-colors opacity-0 pointer-events-none">
          {/* Spacer to balance layout */}
          <span className="material-symbols-outlined text-2xl">more_vert</span>
        </button>
      </header>

      {/* Main Content Area: Image Preview */}
      <main className="flex-1 relative w-full h-full flex items-center justify-center bg-black">
        {/* Main Image */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          data-alt="Portrait of a person looking at the camera with natural lighting"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZWZeNN61u32Fd5u1JrMClePJTv-szwoXf8UYd1AJS7hMP7cp2anEctPF5Jp9sNOk_BmIlRS-bH9XkQJxO4xjQJNcvrEXz5x5iJy8txM9RWomNl59GswAVo-sqpaEE1sm4IIBbidDMye82lktlTGHCfKAt6sGXqvMUTjQKvxIgBTMdIaUKWPvM5vhJ-zApV4O3MBddL_mium5JBnuiNRjcuhx7xy_NHc7vG6ggauvg0KwKU4oZ5mQpBNQ5EZ9Nf_zvvTiso-BJ0Io')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent"></div>
        </div>
        {/* Before/After Indicator (Simulated) */}
        <div className="absolute top-24 right-4 bg-black/40 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/10 cursor-pointer select-none active:bg-primary active:border-primary transition-all">
          <span className="material-symbols-outlined text-base align-middle mr-1">compare</span>
          Original
        </div>
      </main>

      {/* Bottom Control Panel */}
      <section className="flex-none bg-background-light dark:bg-background-dark rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-20 pb-8 pt-6 relative border-t border-white/5">
        {/* Drag Handle / Indicator */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
        <div className="flex flex-col gap-6 px-4">
          {/* Intensity Slider */}
          <div className="flex flex-col gap-2 px-2">
            <div className="flex justify-between items-center text-sm font-medium text-slate-500 dark:text-slate-400">
              <span>Intensity</span>
              <span className="text-primary font-bold">75%</span>
            </div>
            <div className="relative flex items-center w-full h-8 cursor-pointer group">
              {/* Track Background */}
              <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                {/* Active Track */}
                <div className="h-full bg-gradient-to-r from-primary/60 to-primary w-[75%] rounded-full relative"></div>
              </div>
              {/* Thumb */}
              <div className="absolute left-[75%] -translate-x-3 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-primary ring-4 ring-primary/20 transform transition-transform group-active:scale-110 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Filter Options Scroll */}
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 px-1 -mx-4 px-5">
            {/* Original */}
            <button className="flex flex-col items-center gap-2 shrink-0 group">
              <div className="w-16 h-16 rounded-full border-2 border-transparent bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden relative transition-all group-hover:bg-slate-300 dark:group-hover:bg-slate-700">
                <span className="material-symbols-outlined text-slate-400">block</span>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Original</span>
            </button>
            {/* Child */}
            <button className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-transparent p-0.5 overflow-hidden relative">
                <div
                  className="w-full h-full rounded-full bg-cover bg-center"
                  data-alt="Child filter preview thumbnail"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZbc1MYayR2NN83kKNyxVeRdttOEGD9XM0-IaSS7MX9HT83wHm1QzP0wNXdmMJmbRQS8ocyiIsGu8AJO32vAqK5pZLOU-J6UAwLNDPUQ1p6FbXaG3650vEO4wxPgn_L63_fUwi1f-2zAT4PJg9L4KPhbykBOqA85ewx407_CCbhEvTtxUNLnoA4ldmFrHdjxqNUrr0P7EHPHn14opgrZkdgZUXxx9uD-mEqW_vqc-hC441BXRMpxV3FwMsBGhXrJsVwjbV1aY2N3Q')" }}
                ></div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Child</span>
            </button>
            {/* Teen */}
            <button className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-transparent p-0.5 overflow-hidden relative">
                <div
                  className="w-full h-full rounded-full bg-cover bg-center grayscale opacity-70"
                  data-alt="Teen filter preview thumbnail"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvFBST6-BLXWAj2C8voT-Erzm9iE7xnDRLmW6UOVwyXeUxnfzLI9M2c8YxheNnGOn1VlkHQdxiTK8XkUhNrIvYrV2TXHrsJJsql_DK--hOU0sZ-zOD1jjksyzT3OfeqLW3SZMk97FThfDx0cqf0JNUFrrtkqLvT0QBuj_MWv-1xkkH41MqTtDhqvbYvqs8UqBFdJ9a7nbRfJN_vfi5f-MPGtBVmiZv1fCGkDeq9AbbV_fiuIpJwCAcRFNhFjQs3SW2BK6CvQGv2zo')" }}
                ></div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Teen</span>
            </button>
            {/* Young 2 (Active) */}
            <button className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-primary p-0.5 overflow-hidden relative shadow-[0_0_15px_rgba(146,19,236,0.3)]">
                <div
                  className="w-full h-full rounded-full bg-cover bg-center"
                  data-alt="Young Adult filter preview thumbnail"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJJougE04arlkXiDkg3ahcCgq9uTuj9fdCATsIMVqLeSW6D_8gL6P0xE9E9zb48HTJGxhQ3LBSmiODiURajjqZWls-Q0EKVXdjjFGmJxKWP-BFBOYV0m5S-P8ej4MkTVOxBE3q7fIQit_A9c9QbmI3ifVz9yDCPAgP56jo80lSA_adc9uI4y6Ox47D6aFYrP8SV9Kp9P8HJshLeP4D3XgrJL44dcEhIfzpBKXXJYGP4Kr5y5wlusPCHSr4jElQl3xiRhXvsGAkjbs')" }}
                ></div>
                {/* Active Check Overlay */}
                <div className="absolute inset-0 bg-primary/30 flex items-center justify-center rounded-full">
                  <span className="material-symbols-outlined text-white text-lg font-bold">check</span>
                </div>
              </div>
              <span className="text-xs font-bold text-primary">Young 2</span>
            </button>
            {/* Old */}
            <button className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-transparent p-0.5 overflow-hidden relative">
                <div
                  className="w-full h-full rounded-full bg-cover bg-center"
                  data-alt="Old filter preview thumbnail"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCaOA76zm_4c6Ce-4v0gO-SY6HsWG_mn3yjMnTk0zfoONI-00X68OzBfM-6_XsQXOyRu1uNGHsrpv49GjXpDsnhESKx0lxapTmiLiqWxAE7tzWENAyz0GO9wrO92UOAd9V8HefDDStiMJLyTZIt6bmd1A_A4NA7szQPHyX5gQquDmh3BFuGpgs9aVcRzp9iIHckGraP5MyPTKNH9v6zb-Kd2Hf5A2dxCL-ASMDgRMfckfgDh7oHr6DNweg51x4OU3o1DCxxbz9JQLM')" }}
                ></div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Old</span>
            </button>
            {/* Cool Old */}
            <button className="flex flex-col items-center gap-2 shrink-0">
              <div className="w-16 h-16 rounded-full border-2 border-transparent p-0.5 overflow-hidden relative">
                <div
                  className="w-full h-full rounded-full bg-cover bg-center"
                  data-alt="Cool Old filter preview thumbnail"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZv2uom796im92ex2RZq8Kd2EiGzfAsZmErhGOzb_XRIDjmTUNM9r2SUi_KTHp7Iqi9VQA3nycU4WYOrqWDiq5M49i0wWKlCukfZ739pTkTOqvxLOXF9hGg3tzoXokRyUOQakDGNlm7Z7GOv-wOM4Ilueu2xpjQdj5PDnnWNLowA69cpfcPiOUWA_dWdgNjnLHA_MZveO_MDVhYy0SSOSA0C78GF4ihYmPsvv3K93GrX80VWCkL6kmaEDvsD_eUS4PtjEuQRNfyO0')" }}
                ></div>
                <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[0.5rem] font-bold px-1.5 py-0.5 rounded-bl-lg rounded-tr-full">PRO</div>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Cool Old</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            <button className="group flex items-center justify-center gap-2 py-4 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold transition-all active:scale-95 hover:bg-slate-300 dark:hover:bg-slate-700">
              <span className="material-symbols-outlined group-hover:text-red-500 transition-colors">close</span>
              <span>Cancel</span>
            </button>
            <button className="group flex items-center justify-center gap-2 py-4 rounded-full bg-primary text-white font-bold shadow-lg shadow-primary/30 transition-all active:scale-95 hover:bg-primary/90">
              <span className="material-symbols-outlined">check</span>
              <span>Apply</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FilterPreview;
