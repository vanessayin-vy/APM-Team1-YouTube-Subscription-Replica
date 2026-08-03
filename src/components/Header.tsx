import React, { useState } from 'react';
import { USER_PROFILE } from '../data/mockData';
import { AppNotification } from '../types';

interface HeaderProps {
  onToggleSidebar: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCreateFolder: () => void;
  notifications: AppNotification[];
  onMarkNotificationRead: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  onOpenCreateFolder,
  notifications,
  onMarkNotificationRead,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleVoiceSearch = () => {
    setIsVoiceListening(true);
    setTimeout(() => {
      setIsVoiceListening(false);
      onSearchChange('Science & Tech');
    }, 2000);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 h-14 bg-[#0F0F0F] border-b border-white/10">
      {/* Left: Menu & Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-white/10 rounded-full transition-all text-white cursor-pointer"
          title="Toggle Sidebar"
          aria-label="Main menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <a href="#" className="flex items-center gap-1 cursor-pointer select-none">
          <span
            className="material-symbols-outlined text-[#FF0000] text-3xl fill-1"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            play_circle
          </span>
          <span className="text-xl font-bold tracking-tighter text-white font-['Roboto_Flex']">
            YouTube
          </span>
          <span className="text-[10px] bg-red-600/30 text-red-400 font-semibold px-1.5 py-0.5 rounded ml-1 uppercase tracking-wider">
            Feed Organizer
          </span>
        </a>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-[720px] mx-4 flex items-center">
        <div className="flex w-full bg-[#0e0e0e] border border-white/10 rounded-full overflow-hidden focus-within:border-blue-500 transition-colors">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search channels, folders or categories..."
            className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 px-6 py-2 text-white placeholder-[#ebbbb4]/60 text-sm"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="px-2 text-gray-400 hover:text-white"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
          <button
            onClick={() => {}}
            className="px-5 bg-[#2a2a2a] border-l border-white/10 hover:bg-[#353534] transition-all text-white flex items-center justify-center cursor-pointer"
            title="Search"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>

        <button
          onClick={handleVoiceSearch}
          className={`ml-3 p-2 bg-[#0e0e0e] hover:bg-[#353534] rounded-full transition-all text-white cursor-pointer relative ${
            isVoiceListening ? 'animate-pulse bg-red-600/30 border border-red-500' : ''
          }`}
          title="Search with voice"
        >
          <span className="material-symbols-outlined">
            {isVoiceListening ? 'graphic_eq' : 'mic'}
          </span>
        </button>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-2 relative">
        <button
          onClick={onOpenCreateFolder}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-semibold transition-all cursor-pointer border border-white/10"
          title="Create New Folder"
        >
          <span className="material-symbols-outlined text-sm">create_new_folder</span>
          <span>New Folder</span>
        </button>

        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="p-2 hover:bg-[#353534] rounded-full transition-all relative cursor-pointer text-white"
          title="Notifications"
        >
          <span className="material-symbols-outlined">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-[#0F0F0F]">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Notifications Popover Dropdown */}
        {showNotifications && (
          <div className="absolute right-0 top-12 w-80 sm:w-96 bg-[#201f1f] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">Notifications</span>
                {unreadCount > 0 && (
                  <span className="bg-red-600/20 text-red-400 text-xs px-2 py-0.5 rounded-full font-semibold">
                    {unreadCount} new
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowNotifications(false)}
                className="text-gray-400 hover:text-white"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-white/5">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-400 text-sm">
                  No notifications yet
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onMarkNotificationRead(item.id)}
                    className={`p-3 flex items-start gap-3 hover:bg-white/5 transition-colors cursor-pointer ${
                      !item.read ? 'bg-white/5' : ''
                    }`}
                  >
                    <img
                      src={item.channelAvatar}
                      alt={item.channelName}
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-400 font-medium">{item.channelName}</p>
                      <p className="text-xs text-white font-medium line-clamp-2 mt-0.5">
                        {item.videoTitle}
                      </p>
                      <span className="text-[10px] text-gray-500 mt-1 block">
                        {item.timeAgo}
                      </span>
                    </div>
                    {!item.read && (
                      <span className="w-2 h-2 rounded-full bg-red-600 shrink-0 mt-2" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* User Profile Avatar */}
        <div className="relative ml-1">
          <div
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-8 h-8 rounded-full overflow-hidden cursor-pointer border border-white/20 hover:border-white transition-all"
            title={USER_PROFILE.name}
          >
            <img
              src={USER_PROFILE.avatarUrl}
              alt={USER_PROFILE.name}
              className="w-full h-full object-cover"
            />
          </div>

          {showUserMenu && (
            <div className="absolute right-0 top-12 w-64 bg-[#201f1f] border border-white/10 rounded-2xl shadow-2xl z-50 p-3 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex items-center gap-3 p-2 border-b border-white/10 pb-3">
                <img
                  src={USER_PROFILE.avatarUrl}
                  alt={USER_PROFILE.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{USER_PROFILE.name}</h4>
                  <p className="text-xs text-gray-400">{USER_PROFILE.handle}</p>
                </div>
              </div>

              <div className="mt-2 space-y-1 text-xs">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenCreateFolder();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 text-white text-left transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">create_new_folder</span>
                  <span>Create Custom Folder</span>
                </button>
                <div className="border-t border-white/10 my-1"></div>
                <div className="px-3 py-1.5 text-gray-400 font-semibold uppercase text-[10px]">
                  Preferences
                </div>
                <div className="px-3 py-2 text-gray-300 flex items-center justify-between">
                  <span>Theme</span>
                  <span className="text-xs text-red-400 font-medium">Dark OLED</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
