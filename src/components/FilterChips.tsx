import React, { useRef } from 'react';

interface FilterChipsProps {
  activeChip: string;
  onSelectChip: (chip: string) => void;
}

const CHIPS_GROUP_1 = ['All', 'Unwatched', 'Live', 'Posts'];
const CHIPS_GROUP_2 = ['Tech', 'Creative', 'Science', 'AI News', 'Hardware', 'Space', 'Filmmaking', 'Coding'];

export const FilterChips: React.FC<FilterChipsProps> = ({ activeChip, onSelectChip }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <section className="flex items-center gap-3 mb-8 sticky top-[56px] bg-[#0F0F0F]/95 backdrop-blur-md py-4 z-30 -mx-2 px-2">
      <div
        ref={scrollRef}
        className="flex items-center gap-3 overflow-x-auto hide-scrollbar scroll-smooth flex-1 py-1"
      >
        {CHIPS_GROUP_1.map((chip) => {
          const isActive = activeChip === chip;
          return (
            <button
              key={chip}
              onClick={() => onSelectChip(chip)}
              className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-white text-black'
                  : 'bg-[#2a2a2a] text-white hover:bg-[#353534]'
              }`}
            >
              {chip}
            </button>
          );
        })}

        <div className="h-6 w-[1px] bg-white/20 mx-1 shrink-0" />

        {CHIPS_GROUP_2.map((chip) => {
          const isActive = activeChip === chip;
          return (
            <button
              key={chip}
              onClick={() => onSelectChip(chip)}
              className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-white text-black'
                  : 'bg-[#2a2a2a] text-white hover:bg-[#353534]'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <button
        onClick={scrollRight}
        className="p-2 hover:bg-[#353534] rounded-full text-white transition-all shrink-0 cursor-pointer"
        title="Scroll right"
      >
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </section>
  );
};

