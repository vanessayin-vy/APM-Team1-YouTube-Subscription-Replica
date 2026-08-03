import React from 'react';

interface HeroBannerProps {
  onCreateFolder: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onCreateFolder }) => {
  return (
    <section className="relative w-full rounded-3xl overflow-hidden mb-8 glass-panel group transition-all duration-500 hover:scale-[1.005] border border-white/10 bg-gradient-to-r from-[#201f1f] via-[#1c1b1b] to-[#131313]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F]/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col justify-center h-full min-h-[192px] px-8 sm:px-12 py-8">
        <div className="max-w-xl">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight mb-2 leading-tight">
            Your Subscriptions
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mb-6 max-w-md font-normal leading-relaxed">
            Create custom folders to categorize your favorite channels and never miss an upload.
          </p>
          <button
            onClick={onCreateFolder}
            className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-gray-200 transition-all cursor-pointer shadow-lg active:scale-95"
          >
            <span className="material-symbols-outlined text-xl">create_new_folder</span>
            <span>Create New Folder</span>
          </button>
        </div>
      </div>

      <div className="absolute right-8 sm:right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-700 hidden md:block">
        <span className="material-symbols-outlined text-[120px] text-white rotate-12">
          folder_managed
        </span>
      </div>
    </section>
  );
};
