import { useState, useMemo } from 'react';
import {
  INITIAL_CHANNELS,
  INITIAL_FOLDERS,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { Channel, Folder, NotificationLevel, AppNotification } from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HeroBanner } from './components/HeroBanner';
import { FilterChips } from './components/FilterChips';
import { FolderCard } from './components/FolderCard';
import { SubscriptionCard } from './components/SubscriptionCard';
import { CreateFolderModal } from './components/CreateFolderModal';
import { AddToFolderModal } from './components/AddToFolderModal';
import { ChannelFeedDrawer } from './components/ChannelFeedDrawer';
import { DisqusForum } from './components/DisqusForum';

export default function App() {
  // App Core State
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('Subscriptions');

  // Data State
  const [channels, setChannels] = useState<Channel[]>(INITIAL_CHANNELS);
  const [folders, setFolders] = useState<Folder[]>(INITIAL_FOLDERS);
  const [notifications, setNotifications] =
    useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Sorting & View Mode
  const [sortBy, setSortBy] = useState<'subscribers' | 'alphabetical' | 'unread'>(
    'subscribers'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(4);

  // Modals & Overlays State
  const [isCreateFolderOpen, setIsCreateFolderOpen] = useState(false);
  const [folderToEdit, setFolderToEdit] = useState<Folder | null>(null);
  const [isAddToFolderOpen, setIsAddToFolderOpen] = useState(false);
  const [selectedChannelForFolder, setSelectedChannelForFolder] =
    useState<Channel | null>(null);
  const [selectedChannelForDrawer, setSelectedChannelForDrawer] =
    useState<Channel | null>(null);

  // Handlers
  const handleToggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleUpdateNotificationSetting = (
    channelId: string,
    setting: NotificationLevel
  ) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === channelId ? { ...ch, notificationSetting: setting } : ch
      )
    );
  };

  const handleToggleExpandFolder = (folderId: string) => {
    setFolders((prev) =>
      prev.map((f) => (f.id === folderId ? { ...f, isExpanded: !f.isExpanded } : f))
    );
  };

  const handleSelectSubcategory = (folderId: string, subcat: string) => {
    setFolders((prev) =>
      prev.map((f) =>
        f.id === folderId ? { ...f, activeSubcategory: subcat } : f
      )
    );
  };

  const handleSaveFolder = (folderData: Partial<Folder>) => {
    if (folderToEdit) {
      setFolders((prev) =>
        prev.map((f) =>
          f.id === folderToEdit.id ? ({ ...f, ...folderData } as Folder) : f
        )
      );
    } else {
      const newFolder: Folder = {
        id: folderData.id || `folder-${Date.now()}`,
        name: folderData.name || 'New Folder',
        icon: folderData.icon || 'folder',
        subcategories: folderData.subcategories || ['General'],
        activeSubcategory: 'All',
        channelIds: folderData.channelIds || [],
        isExpanded: true,
        themeColor: folderData.themeColor || 'primary',
        badgeText: folderData.badgeText || 'Custom Folder',
      };
      setFolders((prev) => [newFolder, ...prev]);
    }
  };

  const handleToggleChannelInFolder = (folderId: string, channelId: string) => {
    setFolders((prev) =>
      prev.map((f) => {
        if (f.id !== folderId) return f;
        const exists = f.channelIds.includes(channelId);
        const updatedIds = exists
          ? f.channelIds.filter((id) => id !== channelId)
          : [...f.channelIds, channelId];

        return {
          ...f,
          channelIds: updatedIds,
          badgeText: `${f.subcategories.length} Subcategories • ${updatedIds.length} Channels`,
        };
      })
    );
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Filter & Search Logic
  const filteredChannels = useMemo(() => {
    return channels.filter((ch) => {
      const queryMatch =
        !searchQuery ||
        ch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ch.handle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ch.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      let chipMatch = true;
      if (activeChip === 'All') {
        chipMatch = true;
      } else if (activeChip === 'Unwatched') {
        chipMatch = ch.unreadCount > 0;
      } else if (activeChip !== 'Posts' && activeChip !== 'Live') {
        chipMatch =
          ch.primaryCategory.toLowerCase().includes(activeChip.toLowerCase()) ||
          ch.tags.some((t) => t.toLowerCase().includes(activeChip.toLowerCase()));
      }

      return queryMatch && chipMatch;
    });
  }, [channels, searchQuery, activeChip]);

  // Sorted Subscriptions
  const sortedChannels = useMemo(() => {
    const list = [...filteredChannels];
    if (sortBy === 'subscribers') {
      list.sort((a, b) => b.subscribersCount - a.subscribersCount);
    } else if (sortBy === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'unread') {
      list.sort((a, b) => b.unreadCount - a.unreadCount);
    }
    return list;
  }, [filteredChannels, sortBy]);

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col font-['Roboto_Flex']">
      {/* Top Navigation */}
      <Header
        onToggleSidebar={handleToggleSidebar}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreateFolder={() => {
          setFolderToEdit(null);
          setIsCreateFolderOpen(true);
        }}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
      />

      <div className="flex flex-1 pt-14">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          channels={channels}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onSelectChannel={(ch) => setSelectedChannelForDrawer(ch)}
        />

        {/* Main Workspace Canvas */}
        <main
          className={`flex-1 p-4 sm:p-8 transition-all duration-300 overflow-x-hidden ${
            sidebarOpen ? 'ml-0 md:ml-[240px]' : 'ml-0 md:ml-[72px]'
          }`}
        >
          {/* Hero Banner */}
          <HeroBanner
            onCreateFolder={() => {
              setFolderToEdit(null);
              setIsCreateFolderOpen(true);
            }}
          />

          {/* Sticky Filter Chips */}
          <FilterChips activeChip={activeChip} onSelectChip={setActiveChip} />

          {/* Personalized Custom Folders Section */}
          <section className="flex flex-col gap-6 mb-12">
            {folders.map((folder) => {
              const channelsInFolder = channels.filter((ch) =>
                folder.channelIds.includes(ch.id)
              );
              return (
                <FolderCard
                  key={folder.id}
                  folder={folder}
                  channelsInFolder={channelsInFolder}
                  folderViewMode="thumbnails"
                  onToggleExpand={handleToggleExpandFolder}
                  onSelectSubcategory={handleSelectSubcategory}
                  onEditFolder={(f) => {
                    setFolderToEdit(f);
                    setIsCreateFolderOpen(true);
                  }}
                  onAddChannelToFolder={(f) => {
                    setSelectedChannelForFolder(channels[0]);
                    setIsAddToFolderOpen(true);
                  }}
                  onSelectChannel={(ch) => setSelectedChannelForDrawer(ch)}
                />
              );
            })}
          </section>

          {/* All Subscriptions Grid Section */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white font-['Roboto_Flex']">
                All Subscriptions
              </h2>

              <div className="flex items-center gap-3">
                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 bg-[#201f1f] px-3 py-1.5 rounded-lg border border-white/10 text-xs font-bold text-white">
                  <span className="material-symbols-outlined text-base">sort</span>
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as 'subscribers' | 'alphabetical' | 'unread')
                    }
                    className="bg-transparent text-white focus:outline-none cursor-pointer"
                  >
                    <option value="subscribers" className="bg-[#201f1f] text-white">
                      Subscribers
                    </option>
                    <option value="alphabetical" className="bg-[#201f1f] text-white">
                      Alphabetical
                    </option>
                    <option value="unread" className="bg-[#201f1f] text-white">
                      Unread Updates
                    </option>
                  </select>
                </div>

                {/* View Mode Switcher */}
                <div className="flex bg-[#201f1f] rounded-lg overflow-hidden border border-white/10">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === 'grid' ? 'bg-[#353534] text-white' : 'text-gray-400'
                    }`}
                    title="Grid view"
                  >
                    <span className="material-symbols-outlined text-lg">grid_view</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 cursor-pointer ${
                      viewMode === 'list' ? 'bg-[#353534] text-white' : 'text-gray-400'
                    }`}
                    title="List view"
                  >
                    <span className="material-symbols-outlined text-lg">list</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Grid vs List View */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sortedChannels.slice(0, visibleCount).map((channel) => (
                  <SubscriptionCard
                    key={channel.id}
                    channel={channel}
                    onUpdateNotificationSetting={handleUpdateNotificationSetting}
                    onOpenAddToFolder={(ch) => {
                      setSelectedChannelForFolder(ch);
                      setIsAddToFolderOpen(true);
                    }}
                    onSelectChannel={(ch) => setSelectedChannelForDrawer(ch)}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {sortedChannels.slice(0, visibleCount).map((channel) => (
                  <div
                    key={channel.id}
                    className="p-4 bg-[#1c1b1b] border border-white/10 rounded-2xl flex items-center justify-between hover:bg-[#201f1f] transition-all"
                  >
                    <div
                      onClick={() => setSelectedChannelForDrawer(channel)}
                      className="flex items-center gap-4 cursor-pointer"
                    >
                      <img
                        src={channel.avatarUrl}
                        alt={channel.name}
                        className="w-12 h-12 rounded-full object-cover border border-white/10"
                      />
                      <div>
                        <div className="flex items-center gap-1">
                          <h4 className="font-bold text-white text-sm">{channel.name}</h4>
                          {channel.verified && (
                            <span className="material-symbols-outlined text-sky-400 text-xs">
                              check_circle
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400">{channel.subscribers} subscribers</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedChannelForFolder(channel);
                          setIsAddToFolderOpen(true);
                        }}
                        className="p-2 hover:bg-[#353534] rounded-full text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">
                          create_new_folder
                        </span>
                      </button>

                      <button
                        onClick={() =>
                          handleUpdateNotificationSetting(
                            channel.id,
                            channel.notificationSetting === 'all' ? 'none' : 'all'
                          )
                        }
                        className="px-4 py-1.5 bg-[#353534] hover:bg-[#3f3f3f] text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
                      >
                        Subscribed
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Show More Button */}
            {visibleCount < sortedChannels.length && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 4)}
                  className="px-8 py-3 rounded-full border border-white/10 font-bold text-sm text-white hover:bg-[#353534] transition-all cursor-pointer shadow-md"
                >
                  Show more ({sortedChannels.length - visibleCount})
                </button>
              </div>
            )}
          </section>

          {/* Disqus Forum */}
          <DisqusForum />
        </main>
      </div>

      {/* Modals & Overlays */}
      <CreateFolderModal
        isOpen={isCreateFolderOpen}
        folderToEdit={folderToEdit}
        allChannels={channels}
        onClose={() => {
          setIsCreateFolderOpen(false);
          setFolderToEdit(null);
        }}
        onSave={handleSaveFolder}
      />

      <AddToFolderModal
        isOpen={isAddToFolderOpen}
        channel={selectedChannelForFolder}
        folders={folders}
        onClose={() => {
          setIsAddToFolderOpen(false);
          setSelectedChannelForFolder(null);
        }}
        onToggleChannelInFolder={handleToggleChannelInFolder}
        onOpenCreateFolder={() => {
          setFolderToEdit(null);
          setIsCreateFolderOpen(true);
        }}
      />

      <ChannelFeedDrawer
        channel={selectedChannelForDrawer}
        onClose={() => setSelectedChannelForDrawer(null)}
        onUpdateNotificationSetting={handleUpdateNotificationSetting}
        onOpenAddToFolder={(ch) => {
          setSelectedChannelForDrawer(null);
          setSelectedChannelForFolder(ch);
          setIsAddToFolderOpen(true);
        }}
      />
    </div>
  );
}
