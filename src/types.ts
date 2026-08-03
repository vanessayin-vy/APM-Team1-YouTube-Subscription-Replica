export type NotificationLevel = 'all' | 'personalized' | 'none' | 'unsubscribed';

export interface Video {
  id: string;
  title: string;
  views: string;
  publishedAt: string;
  duration: string;
  thumbnailUrl: string;
  unread?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  subscribers: string;
  subscribersCount: number;
  avatarUrl: string;
  verified: boolean;
  unreadCount: number;
  notificationSetting: NotificationLevel;
  primaryCategory: string;
  tags: string[];
  description: string;
  latestVideo?: Video;
  recentVideos?: Video[];
}

export interface Folder {
  id: string;
  name: string;
  icon: string; // Material Symbol name e.g. 'science', 'palette', 'sports_esports'
  subcategories: string[];
  activeSubcategory: string | 'All';
  channelIds: string[];
  isExpanded: boolean;
  themeColor: 'primary' | 'secondary' | 'tertiary' | 'emerald' | 'amber';
  badgeText?: string;
}

export interface AppNotification {
  id: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  videoTitle: string;
  videoThumbnail: string;
  timeAgo: string;
  read: boolean;
}
