import React, { useState } from 'react';
import { Channel, NotificationLevel } from '../types';

interface SubscriptionCardProps {
  channel: Channel;
  onUpdateNotificationSetting: (channelId: string, level: NotificationLevel) => void;
  onOpenAddToFolder: (channel: Channel) => void;
  onSelectChannel: (channel: Channel) => void;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  channel,
  onUpdateNotificationSetting,
  onOpenAddToFolder,
  onSelectChannel,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const getNotifIcon = (setting: NotificationLevel) => {
    switch (setting) {
      case 'all':
        return 'notifications_active';
      case 'personalized':
        return 'notifications';
      case 'none':
        return 'notifications_off';
      case 'unsubscribed':
        return 'notifications_none';
      default:
        return 'notifications';
    }
  };

  return (
    <div className="bg-[#1c1b1b] rounded-2xl p-6 border border-white/10 hover:bg-[#201f1f] transition-all group relative">
      <div className="flex flex-col items-center text-center gap-4">
        {/* Avatar with Verified Badge */}
        <div
          onClick={() => onSelectChannel(channel)}
          className="relative cursor-pointer group-hover:scale-105 transition-transform"
        >
          <img
            src={channel.avatarUrl}
            alt={channel.name}
            className="w-24 h-24 rounded-full object-cover shadow-2xl border-2 border-white/10"
          />
          {channel.verified && (
            <div
              className="absolute -top-1 -right-1 w-6 h-6 bg-sky-500 rounded-full border-2 border-[#1c1b1b] flex items-center justify-center shadow-md"
              title="Verified Channel"
            >
              <span className="material-symbols-outlined text-white text-xs">check_circle</span>
            </div>
          )}
        </div>

        {/* Channel Title & Folder Button */}
        <div>
          <div className="flex items-center justify-center gap-1">
            <h4
              onClick={() => onSelectChannel(channel)}
              className="font-bold text-lg text-white hover:text-red-400 transition-colors cursor-pointer"
            >
              {channel.name}
            </h4>
            <button
              onClick={() => onOpenAddToFolder(channel)}
              className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#353534] rounded-full transition-all text-gray-300 hover:text-white cursor-pointer"
              title="Add / Manage Folder"
            >
              <span className="material-symbols-outlined text-sm">create_new_folder</span>
            </button>
          </div>
          <p className="text-gray-400 text-xs mt-0.5">{channel.subscribers} subscribers</p>
        </div>

        {/* Subscribed Dropdown Button */}
        <div className="relative w-full">
          {channel.notificationSetting === 'unsubscribed' ? (
            <button
              onClick={() => onUpdateNotificationSetting(channel.id, 'all')}
              className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <span>Subscribe</span>
            </button>
          ) : (
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-full bg-[#353534] hover:bg-[#3f3f3f] text-white px-4 py-2 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">
                {getNotifIcon(channel.notificationSetting)}
              </span>
              <span>Subscribed</span>
              <span className="material-symbols-outlined text-lg">expand_more</span>
            </button>
          )}

          {/* Dropdown Options */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-12 bg-[#2a2a2a] border border-white/10 rounded-2xl shadow-2xl z-30 p-2 space-y-1 text-left text-xs animate-in fade-in slide-in-from-top-1 duration-150">
              <button
                onClick={() => {
                  onUpdateNotificationSetting(channel.id, 'all');
                  setShowDropdown(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  channel.notificationSetting === 'all'
                    ? 'bg-white/10 text-white font-bold'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-sm">notifications_active</span>
                <div>
                  <div className="font-semibold">All</div>
                  <div className="text-[10px] text-gray-400">Get all upload alerts</div>
                </div>
              </button>

              <button
                onClick={() => {
                  onUpdateNotificationSetting(channel.id, 'personalized');
                  setShowDropdown(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  channel.notificationSetting === 'personalized'
                    ? 'bg-white/10 text-white font-bold'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-sm">notifications</span>
                <div>
                  <div className="font-semibold">Personalized</div>
                  <div className="text-[10px] text-gray-400">Occasional video highlights</div>
                </div>
              </button>

              <button
                onClick={() => {
                  onUpdateNotificationSetting(channel.id, 'none');
                  setShowDropdown(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  channel.notificationSetting === 'none'
                    ? 'bg-white/10 text-white font-bold'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-sm">notifications_off</span>
                <div>
                  <div className="font-semibold">None</div>
                  <div className="text-[10px] text-gray-400">Mute all notifications</div>
                </div>
              </button>

              <div className="border-t border-white/10 my-1" />

              <button
                onClick={() => {
                  onUpdateNotificationSetting(channel.id, 'unsubscribed');
                  setShowDropdown(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 text-left transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">person_remove</span>
                <span className="font-semibold">Unsubscribe</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
