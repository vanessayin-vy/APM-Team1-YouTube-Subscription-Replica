import React from 'react';
import { Channel, Folder } from '../types';

interface AddToFolderModalProps {
  isOpen: boolean;
  channel: Channel | null;
  folders: Folder[];
  onClose: () => void;
  onToggleChannelInFolder: (folderId: string, channelId: string) => void;
  onOpenCreateFolder: () => void;
}

export const AddToFolderModal: React.FC<AddToFolderModalProps> = ({
  isOpen,
  channel,
  folders,
  onClose,
  onToggleChannelInFolder,
  onOpenCreateFolder,
}) => {
  if (!isOpen || !channel) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#201f1f] border border-white/10 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={channel.avatarUrl}
              alt={channel.name}
              className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <div>
              <h3 className="font-bold text-white text-base font-['Roboto_Flex']">
                Save {channel.name} to...
              </h3>
              <p className="text-xs text-gray-400">{channel.subscribers} subscribers</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Folders List */}
        <div className="p-5 space-y-2 max-h-64 overflow-y-auto">
          {folders.map((folder) => {
            const isIncluded = folder.channelIds.includes(channel.id);
            return (
              <div
                key={folder.id}
                onClick={() => onToggleChannelInFolder(folder.id, channel.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  isIncluded
                    ? 'border-orange-500/50 bg-orange-500/10'
                    : 'border-white/5 hover:bg-white/5'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-orange-400">
                  <span className="material-symbols-outlined text-xl">{folder.icon}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{folder.name}</h4>
                  <p className="text-[11px] text-gray-400">
                    {folder.channelIds.length} channels included
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={isIncluded}
                  onChange={() => {}}
                  className="rounded border-gray-600 text-orange-500 focus:ring-0 w-4 h-4 cursor-pointer"
                />
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between bg-[#191818]">
          <button
            onClick={() => {
              onClose();
              onOpenCreateFolder();
            }}
            className="flex items-center gap-2 text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            <span>Create New Folder</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-white text-black hover:bg-gray-200 rounded-full text-xs font-bold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
