import React, { useState } from 'react';
import { Channel, NotificationLevel } from '../types';

interface ChannelFeedDrawerProps {
  channel: Channel | null;
  onClose: () => void;
  onUpdateNotificationSetting: (channelId: string, level: NotificationLevel) => void;
  onOpenAddToFolder: (channel: Channel) => void;
}

export const ChannelFeedDrawer: React.FC<ChannelFeedDrawerProps> = ({
  channel,
  onClose,
  onUpdateNotificationSetting,
  onOpenAddToFolder,
}) => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  if (!channel) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#1c1b1b] border border-white/10 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Banner Top */}
        <div className="relative h-32 sm:h-40 bg-gradient-to-r from-red-900/40 via-purple-900/30 to-blue-900/40 border-b border-white/10 flex items-end p-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-gray-300 hover:text-white transition-colors z-10 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>

          <div className="flex items-end gap-4 translate-y-6">
            <img
              src={channel.avatarUrl}
              alt={channel.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-[#1c1b1b] shadow-2xl shrink-0"
            />
            <div className="mb-2">
              <div className="flex items-center gap-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-white font-['Roboto_Flex']">
                  {channel.name}
                </h2>
                {channel.verified && (
                  <span className="material-symbols-outlined text-sky-400 text-lg">
                    check_circle
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-300">
                {channel.handle} • {channel.subscribers} subscribers
              </p>
            </div>
          </div>
        </div>

        {/* Channel Details Bar */}
        <div className="pt-8 px-6 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-[#201f1f]">
          <p className="text-xs text-gray-300 max-w-md line-clamp-2">{channel.description}</p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenAddToFolder(channel)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer border border-white/10"
            >
              <span className="material-symbols-outlined text-sm">create_new_folder</span>
              <span>Organize</span>
            </button>

            <button
              onClick={() =>
                onUpdateNotificationSetting(
                  channel.id,
                  channel.notificationSetting === 'all' ? 'none' : 'all'
                )
              }
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span className="material-symbols-outlined text-sm">
                {channel.notificationSetting === 'all'
                  ? 'notifications_active'
                  : 'notifications'}
              </span>
              <span>Subscribed</span>
            </button>
          </div>
        </div>

        {/* Videos Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Latest Video Card / Player */}
          {channel.latestVideo && (
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Latest Video Upload
              </h3>
              <div className="bg-[#131313] rounded-2xl overflow-hidden border border-white/10 group">
                {playingVideoId === channel.latestVideo.id ? (
                  <div className="relative aspect-video bg-black flex flex-col items-center justify-center text-center p-6">
                    <span className="material-symbols-outlined text-red-600 text-6xl animate-pulse mb-3">
                      play_circle
                    </span>
                    <h4 className="text-white font-bold text-lg max-w-lg">
                      Playing: {channel.latestVideo.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {channel.latestVideo.views} • {channel.latestVideo.publishedAt}
                    </p>
                    <button
                      onClick={() => setPlayingVideoId(null)}
                      className="mt-4 px-4 py-1.5 bg-white/10 hover:bg-white/20 text-xs text-white rounded-full font-bold"
                    >
                      Close Player
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setPlayingVideoId(channel.latestVideo!.id)}
                    className="relative aspect-video cursor-pointer overflow-hidden"
                  >
                    <img
                      src={channel.latestVideo.thumbnailUrl}
                      alt={channel.latestVideo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                        <span
                          className="material-symbols-outlined text-3xl fill-1 ml-0.5"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-bold px-2 py-0.5 rounded">
                      {channel.latestVideo.duration}
                    </span>
                  </div>
                )}

                <div className="p-4">
                  <h4 className="font-bold text-white text-base font-['Roboto_Flex']">
                    {channel.latestVideo.title}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    {channel.latestVideo.views} • {channel.latestVideo.publishedAt}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Topic Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {channel.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
