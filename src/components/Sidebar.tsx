import React from 'react';
import { Channel } from '../types';

interface SidebarProps {
  isOpen: boolean;
  channels: Channel[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onSelectChannel: (channel: Channel) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  channels,
  selectedCategory,
  onSelectCategory,
  onSelectChannel,
}) => {
  return (
    <aside
      className={`fixed left-0 top-14 h-[calc(100vh-56px)] flex flex-col p-3 gap-1 overflow-y-auto hide-scrollbar z-40 bg-[#0F0F0F] transition-all duration-300 border-r border-white/5 ${
        isOpen ? 'w-[240px]' : 'w-[72px] items-center'
      }`}
    >
      {/* Primary Nav */}
      <nav className={`flex flex-col gap-1 border-b border-white/10 pb-4 mb-2 ${isOpen ? 'w-full' : 'w-full items-center'}`}>
        <button
          onClick={() => onSelectCategory('All')}
          className={`flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white w-full ${
            selectedCategory === 'All' ? 'bg-[#2a2a2a] font-bold' : ''
          }`}
          title="Home"
        >
          <span className="material-symbols-outlined shrink-0">home</span>
          {isOpen && <span className="text-sm font-medium">Home</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Shorts')}
          className={`flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white w-full ${
            selectedCategory === 'Shorts' ? 'bg-[#2a2a2a] font-bold' : ''
          }`}
          title="Shorts"
        >
          <span className="material-symbols-outlined shrink-0">video_library</span>
          {isOpen && <span className="text-sm font-medium">Shorts</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Subscriptions')}
          className={`flex items-center gap-6 px-3 py-2.5 rounded-xl bg-[#2a2a2a] font-bold transition-all text-white w-full ${
            selectedCategory === 'Subscriptions' ? 'bg-[#2a2a2a]' : ''
          }`}
          title="Subscriptions"
        >
          <span
            className="material-symbols-outlined shrink-0 text-red-500 fill-1"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            subscriptions
          </span>
          {isOpen && <span className="text-sm font-bold">Subscriptions</span>}
        </button>
      </nav>

      {/* Library Section */}
      {isOpen ? (
        <div className="px-3 py-2 flex items-center justify-between text-white select-none">
          <span className="text-base font-bold font-['Roboto_Flex']">Library</span>
          <span className="material-symbols-outlined text-sm text-gray-400">chevron_right</span>
        </div>
      ) : (
        <div className="my-1 border-b border-white/10 w-full" />
      )}

      <nav className={`flex flex-col gap-1 border-b border-white/10 pb-4 mb-2 ${isOpen ? 'w-full' : 'w-full items-center'}`}>
        <button
          onClick={() => onSelectCategory('History')}
          className="flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white/90 w-full"
          title="History"
        >
          <span className="material-symbols-outlined shrink-0">history</span>
          {isOpen && <span className="text-sm">History</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Playlists')}
          className="flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white/90 w-full"
          title="Playlists"
        >
          <span className="material-symbols-outlined shrink-0">playlist_play</span>
          {isOpen && <span className="text-sm">Playlists</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Your videos')}
          className="flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white/90 w-full"
          title="Your videos"
        >
          <span className="material-symbols-outlined shrink-0">smart_display</span>
          {isOpen && <span className="text-sm">Your videos</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Watch later')}
          className="flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white/90 w-full"
          title="Watch later"
        >
          <span className="material-symbols-outlined shrink-0">schedule</span>
          {isOpen && <span className="text-sm">Watch later</span>}
        </button>

        <button
          onClick={() => onSelectCategory('Liked videos')}
          className="flex items-center gap-6 px-3 py-2.5 rounded-xl hover:bg-[#353534] transition-all text-white/90 w-full"
          title="Liked videos"
        >
          <span className="material-symbols-outlined shrink-0">thumb_up</span>
          {isOpen && <span className="text-sm">Liked videos</span>}
        </button>
      </nav>

      {/* Subscriptions List */}
      {isOpen && (
        <div className="px-3 pb-2 text-gray-400 font-bold uppercase text-[11px] tracking-wider select-none">
          Subscriptions
        </div>
      )}

      <div className="flex flex-col gap-1 w-full">
        {channels.slice(0, 8).map((ch) => (
          <div
            key={ch.id}
            onClick={() => onSelectChannel(ch)}
            className={`flex items-center gap-4 px-2 py-1.5 rounded-xl hover:bg-[#353534] cursor-pointer transition-all group w-full ${
              !isOpen ? 'justify-center' : ''
            }`}
            title={ch.name}
          >
            <div className="relative shrink-0">
              <img
                src={ch.avatarUrl}
                alt={ch.name}
                className="w-7 h-7 rounded-full object-cover border border-white/10"
              />
              {ch.unreadCount > 0 && !isOpen && (
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-sky-400 rounded-full border border-[#0F0F0F]" />
              )}
            </div>

            {isOpen && (
              <>
                <span className="text-xs font-medium text-white/90 flex-1 truncate group-hover:text-white">
                  {ch.name}
                </span>
                {ch.unreadCount > 0 && (
                  <div className="w-2 h-2 bg-sky-400 rounded-full group-hover:bg-sky-300 shrink-0" />
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};
