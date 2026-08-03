import React, { useState } from 'react';
import { Folder, Channel } from '../types';

interface CreateFolderModalProps {
  isOpen: boolean;
  folderToEdit?: Folder | null;
  allChannels: Channel[];
  onClose: () => void;
  onSave: (folderData: Partial<Folder>) => void;
}

const AVAILABLE_ICONS = [
  'science',
  'palette',
  'sports_esports',
  'code',
  'movie',
  'music_note',
  'rocket_launch',
  'menu_book',
  'smart_toy',
  'terminal',
];

export const CreateFolderModal: React.FC<CreateFolderModalProps> = ({
  isOpen,
  folderToEdit,
  allChannels,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState(folderToEdit ? folderToEdit.name : '');
  const [icon, setIcon] = useState(folderToEdit ? folderToEdit.icon : 'folder');
  const [subcategoriesText, setSubcategoriesText] = useState(
    folderToEdit ? folderToEdit.subcategories.join(', ') : ''
  );
  const [selectedChannelIds, setSelectedChannelIds] = useState<string[]>(
    folderToEdit ? folderToEdit.channelIds : []
  );

  if (!isOpen) return null;

  const toggleChannel = (id: string) => {
    setSelectedChannelIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const subcats = subcategoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      id: folderToEdit ? folderToEdit.id : `folder-${Date.now()}`,
      name: name.trim(),
      icon,
      subcategories: subcats.length > 0 ? subcats : ['General'],
      activeSubcategory: 'All',
      channelIds: selectedChannelIds,
      isExpanded: true,
      themeColor: 'primary',
      badgeText: `${subcats.length} Subcategories • ${selectedChannelIds.length} Channels`,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#201f1f] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-orange-400 text-2xl">
              create_new_folder
            </span>
            <h3 className="text-lg font-bold text-white font-['Roboto_Flex']">
              {folderToEdit ? 'Edit Folder' : 'Create Custom Folder'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Folder Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Gaming & Esports, AI & Coding..."
              className="w-full bg-[#131313] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-400 transition-colors"
              required
            />
          </div>

          {/* Icon Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Select Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_ICONS.map((ic) => (
                <button
                  type="button"
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                    icon === ic
                      ? 'border-orange-400 bg-orange-500/20 text-orange-400'
                      : 'border-white/10 bg-[#131313] text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{ic}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Subcategories */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Subcategories (comma separated)
            </label>
            <input
              type="text"
              value={subcategoriesText}
              onChange={(e) => setSubcategoriesText(e.target.value)}
              placeholder="e.g. AI News, Hardware, Space"
              className="w-full bg-[#131313] border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-400 transition-colors"
            />
          </div>

          {/* Channels checklist */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              Include Channels ({selectedChannelIds.length} selected)
            </label>
            <div className="max-h-48 overflow-y-auto space-y-1 bg-[#131313] border border-white/10 rounded-xl p-2">
              {allChannels.map((ch) => {
                const isSelected = selectedChannelIds.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    onClick={() => toggleChannel(ch.id)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                      isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="rounded border-gray-600 text-orange-500 focus:ring-0"
                    />
                    <img
                      src={ch.avatarUrl}
                      alt={ch.name}
                      className="w-7 h-7 rounded-full object-cover"
                    />
                    <span className="text-xs text-white font-medium flex-1 truncate">
                      {ch.name}
                    </span>
                    <span className="text-[10px] text-gray-400">{ch.subscribers}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-bold text-gray-300 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-full text-xs font-bold transition-all shadow-lg cursor-pointer"
            >
              {folderToEdit ? 'Save Changes' : 'Create Folder'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
