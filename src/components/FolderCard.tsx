import React, { useState } from 'react';
import { Folder, Channel } from '../types';

interface FolderCardProps {
  folder: Folder;
  channelsInFolder: Channel[];
  onToggleExpand: (folderId: string) => void;
  onSelectSubcategory: (folderId: string, subcat: string) => void;
  onEditFolder: (folder: Folder) => void;
  onAddChannelToFolder: (folder: Folder) => void;
  onSelectChannel: (channel: Channel) => void;
  folderViewMode?: 'thumbnails' | 'avatars';
}

export const FolderCard: React.FC<FolderCardProps> = ({
  folder,
  channelsInFolder,
  onToggleExpand,
  onSelectSubcategory,
  onEditFolder,
  onAddChannelToFolder,
  onSelectChannel,
  folderViewMode = 'thumbnails',
}) => {
  const [localViewMode, setLocalViewMode] = useState<'thumbnails' | 'avatars'>(folderViewMode);

  // Sync prop if changed
  React.useEffect(() => {
    setLocalViewMode(folderViewMode);
  }, [folderViewMode]);

  // Filter channels if subcategory is selected
  const displayedChannels =
    folder.activeSubcategory && folder.activeSubcategory !== 'All'
      ? channelsInFolder.filter(
          (ch) =>
            ch.tags.includes(folder.activeSubcategory) ||
            ch.primaryCategory.toLowerCase().includes(folder.activeSubcategory.toLowerCase())
        )
      : channelsInFolder;

  return (
    <div className="bg-[#201f1f] rounded-2xl overflow-hidden border border-white/10 transition-all">
      {/* Header Bar */}
      <div className="p-5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
            <span className="material-symbols-outlined text-3xl">{folder.icon}</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white font-['Roboto_Flex']">{folder.name}</h3>
            <p className="text-gray-400 text-xs mt-0.5">{folder.badgeText}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle: Thumbnails vs List */}
          <div className="flex bg-[#131313] rounded-lg p-0.5 border border-white/10 mr-2">
            <button
              onClick={() => setLocalViewMode('thumbnails')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                localViewMode === 'thumbnails'
                  ? 'bg-[#353534] text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Thumbnail View"
            >
              <span className="material-symbols-outlined text-base">grid_view</span>
              <span className="hidden sm:inline">Thumbnails</span>
            </button>
            <button
              onClick={() => setLocalViewMode('avatars')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                localViewMode === 'avatars'
                  ? 'bg-[#353534] text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
              title="Folder List View"
            >
              <span className="material-symbols-outlined text-base">view_list</span>
              <span className="hidden sm:inline">List View</span>
            </button>
          </div>

          <button
            onClick={() => onEditFolder(folder)}
            className="p-2 hover:bg-[#353534] rounded-full text-gray-300 hover:text-white transition-all cursor-pointer"
            title="Edit Folder"
          >
            <span className="material-symbols-outlined">edit</span>
          </button>
          <button
            onClick={() => onToggleExpand(folder.id)}
            className="p-2 hover:bg-[#353534] rounded-full text-gray-300 hover:text-white transition-all cursor-pointer"
            title={folder.isExpanded ? 'Collapse Folder' : 'Expand Folder'}
          >
            <span className="material-symbols-outlined">
              {folder.isExpanded ? 'expand_less' : 'expand_more'}
            </span>
          </button>
        </div>
      </div>

      {/* Expanded View */}
      {folder.isExpanded && (
        <div className="p-6">
          {/* Subcategory Pills */}
          {folder.subcategories.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-6">
              <button
                onClick={() => onSelectSubcategory(folder.id, 'All')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  folder.activeSubcategory === 'All'
                    ? 'border border-red-400 text-red-400 bg-red-500/10'
                    : 'border border-white/10 text-gray-400 hover:bg-[#353534]'
                }`}
              >
                All
              </button>
              {folder.subcategories.map((subcat) => {
                const isActive = folder.activeSubcategory === subcat;
                return (
                  <button
                    key={subcat}
                    onClick={() => onSelectSubcategory(folder.id, subcat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'border border-orange-400 text-orange-400 bg-orange-500/10'
                        : 'border border-white/10 text-gray-400 hover:bg-[#353534]'
                    }`}
                  >
                    {subcat}
                  </button>
                );
              })}
            </div>
          )}

          {/* THUMBNAIL VIEW */}
          {localViewMode === 'thumbnails' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 items-start">
              {displayedChannels.map((ch) => {
                const video = ch.latestVideo;
                return (
                  <div
                    key={ch.id}
                    onClick={() => onSelectChannel(ch)}
                    className="bg-[#131313] border border-white/10 hover:border-orange-500/50 rounded-2xl overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] shadow-lg flex flex-col"
                  >
                    {/* Thumbnail Frame */}
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <img
                        src={
                          video?.thumbnailUrl ||
                          'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
                        }
                        alt={video?.title || ch.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                          <span
                            className="material-symbols-outlined text-2xl fill-1 ml-0.5"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            play_arrow
                          </span>
                        </div>
                      </div>

                      {/* Duration Badge */}
                      {video?.duration && (
                        <span className="absolute bottom-2.5 right-2.5 bg-black/80 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                          {video.duration}
                        </span>
                      )}

                      {/* Unread Dot */}
                      {ch.unreadCount > 0 && (
                        <span className="absolute top-2.5 left-2.5 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          New Upload
                        </span>
                      )}
                    </div>

                    {/* Metadata Details */}
                    <div className="p-4 flex gap-3 flex-1">
                      <img
                        src={ch.avatarUrl}
                        alt={ch.name}
                        className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0 mt-0.5"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-sm text-white line-clamp-2 leading-snug group-hover:text-orange-400 transition-colors">
                          {video?.title || `Latest updates from ${ch.name}`}
                        </h4>
                        <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                          <span className="font-medium text-gray-300 truncate">{ch.name}</span>
                          {ch.verified && (
                            <span className="material-symbols-outlined text-sky-400 text-xs shrink-0">
                              check_circle
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {video?.views || '100K views'} • {video?.publishedAt || 'Recently'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Add Channel Button inside Thumbnail View */}
              <div
                onClick={() => onAddChannelToFolder(folder)}
                className="bg-[#131313]/60 border-2 border-dashed border-white/20 hover:border-orange-500/60 rounded-2xl aspect-video flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all hover:bg-[#353534]/40 group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gray-300 group-hover:text-white group-hover:bg-orange-500/20 transition-all mb-2">
                  <span className="material-symbols-outlined text-2xl">add</span>
                </div>
                <span className="text-xs font-bold text-gray-300 group-hover:text-white">
                  Add Channel to Folder
                </span>
              </div>
            </div>
          ) : (
            /* LIST VIEW */
            <div className="flex flex-col gap-3">
              {displayedChannels.map((ch) => (
                <div
                  key={ch.id}
                  onClick={() => onSelectChannel(ch)}
                  className="bg-[#131313] border border-white/10 hover:border-orange-500/50 rounded-xl p-3 sm:p-4 flex items-center justify-between gap-4 cursor-pointer transition-all hover:bg-[#1a1a1a] group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={ch.avatarUrl}
                        alt={ch.name}
                        className="w-12 h-12 rounded-full object-cover border border-white/10 group-hover:scale-105 transition-transform"
                      />
                      {ch.unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 rounded-full border-2 border-[#131313] flex items-center justify-center">
                          <span className="text-[9px] font-bold text-white">{ch.unreadCount}</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-sm text-white truncate group-hover:text-orange-400 transition-colors">
                          {ch.name}
                        </h4>
                        {ch.verified && (
                          <span className="material-symbols-outlined text-sky-400 text-sm shrink-0">
                            check_circle
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 truncate mt-0.5">
                        {ch.handle} • {(ch.subscribersCount / 1000).toFixed(0)}K subscribers
                      </p>
                      {ch.latestVideo && (
                        <p className="text-[11px] text-gray-500 truncate mt-1 hidden sm:block">
                          Latest: <span className="text-gray-300 font-medium">{ch.latestVideo.title}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-gray-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full hidden md:inline-block">
                      {ch.primaryCategory}
                    </span>
                    <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 group-hover:text-white transition-all">
                      <span className="material-symbols-outlined text-xl">chevron_right</span>
                    </button>
                  </div>
                </div>
              ))}

              {/* Add Channel Row */}
              <button
                onClick={() => onAddChannelToFolder(folder)}
                className="border-2 border-dashed border-white/20 hover:border-orange-500/60 rounded-xl p-3 flex items-center justify-center gap-2 text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer font-semibold text-xs py-3"
              >
                <span className="material-symbols-outlined text-lg">add</span>
                Add Channel to Folder
              </button>
            </div>
          )}
        </div>
      )}

      {/* Collapsed View Avatar Stack */}
      {!folder.isExpanded && (
        <div
          onClick={() => onToggleExpand(folder.id)}
          className="p-4 flex items-center justify-between hover:bg-[#353534]/40 cursor-pointer transition-all"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-medium">Included Channels:</span>
            <div className="flex -space-x-3 ml-2">
              {channelsInFolder.slice(0, 3).map((ch) => (
                <div
                  key={ch.id}
                  className="w-8 h-8 rounded-full border-2 border-[#201f1f] overflow-hidden"
                >
                  <img
                    src={ch.avatarUrl}
                    alt={ch.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {channelsInFolder.length > 3 && (
                <div className="w-8 h-8 bg-[#353534] rounded-full border-2 border-[#201f1f] flex items-center justify-center text-[10px] font-bold text-gray-300">
                  +{channelsInFolder.length - 3}
                </div>
              )}
            </div>
          </div>

          <span className="text-xs text-orange-400 font-bold hover:underline">
            Click to view folder details
          </span>
        </div>
      )}
    </div>
  );
};

