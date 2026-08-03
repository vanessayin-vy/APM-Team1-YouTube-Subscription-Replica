import { Channel, Folder, AppNotification } from '../types';

export const USER_PROFILE = {
  name: 'Vanessa Yin',
  handle: '@vanessa_creates',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd4OMh-nl3j-IEt0_vrixEfoFDBSQagQaQhJjuTNypqOje-8FhOrnoC5n_IVPzNnE6xZi6TZv3JchI10olIiWnJgRTfzRm81kVBH92pyfmg00agVb0CCOSY7Pe53nRrcZRKKpiymNMlUf4HUDDutd-lYr9_AqqQBtiVACipDA3syLFMkf44jhHRUgx_bv-z0qOtHEolGoIGz1FIel-8T31nRpd-WMPQqSh3RlMdUkDrfxoEFF1qB8',
  unreadNotifications: 3,
};

export const INITIAL_CHANNELS: Channel[] = [
  {
    id: 'ch-veritasium',
    name: 'Veritasium',
    handle: '@veritasium',
    subscribers: '14.2M',
    subscribersCount: 14200000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9QTa8UBmLhh_4RvQuRVM4GA_Y0-c7LLYojoId1wh2zGEFOz1TfAscdSwAdDu_GYc2p3HPk3DVkcYLb1mPAd5vl9uA8-QXQmvWzlbmpiKSButaSXdsVg4wxoPxcfetsYImruLsU5YaXzOKYw1HTLzIxM0zK6XS3tI386MpZvgCOrwNsm41t-2mZqEdbY0zmklYHC9IdPH88IgJjocJhJD1lZxZ_wm2tnhEjqFZ2gnK1kwIv_t2FG8',
    verified: true,
    unreadCount: 4,
    notificationSetting: 'all',
    primaryCategory: 'Science',
    tags: ['AI News', 'Space', 'Physics', 'Science'],
    description: 'An element of truth - videos about science, education, analysis, and amazing experiments.',
    latestVideo: {
      id: 'v1',
      title: 'The Infinite Hotel Paradox Explained',
      views: '2.4M views',
      publishedAt: '2 hours ago',
      duration: '18:42',
      thumbnailUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=600&q=80',
      unread: true
    },
    recentVideos: [
      {
        id: 'v1',
        title: 'The Infinite Hotel Paradox Explained',
        views: '2.4M views',
        publishedAt: '2 hours ago',
        duration: '18:42',
        thumbnailUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=600&q=80',
        unread: true
      },
      {
        id: 'v2',
        title: 'How Quantum Computers Actually Work',
        views: '5.1M views',
        publishedAt: '3 days ago',
        duration: '22:15',
        thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
        unread: true
      }
    ]
  },
  {
    id: 'ch-mkbhd',
    name: 'MKBHD',
    handle: '@mkbhd',
    subscribers: '18.5M',
    subscribersCount: 18500000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaYc3-zI79rU-LYO1KnNFo34eAhhf4aLKS8CzrfgAV59bOE-pTdOrdIISS4zVO2nnxaLoA26QzrNpDeXZosIL9LaD0GefebHDOfIT-l1XecihnGrOsmPPwsL10a4VVLiRMMn83Y88U81vWACAKG-SAeyuHcw74oST1A8tg7LfwayonIJrb9I-e88RQT24NbWaeWsyTlyUn31BGOFP-2rNSLZGGt1iPowx2tkYcgsZWtubUjFjmt5A',
    verified: true,
    unreadCount: 0,
    notificationSetting: 'personalized',
    primaryCategory: 'Tech',
    tags: ['Hardware', 'AI News', 'Smartphones', 'Gadgets'],
    description: 'Quality tech videos | YouTuber | Geek | Consumer Electronics.',
    latestVideo: {
      id: 'v3',
      title: 'The Future of AI Hardware (Hands-On)',
      views: '1.8M views',
      publishedAt: '1 day ago',
      duration: '15:10',
      thumbnailUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
    },
    recentVideos: [
      {
        id: 'v3',
        title: 'The Future of AI Hardware (Hands-On)',
        views: '1.8M views',
        publishedAt: '1 day ago',
        duration: '15:10',
        thumbnailUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  {
    id: 'ch-coldfusion',
    name: 'ColdFusion',
    handle: '@coldfusion',
    subscribers: '4.2M',
    subscribersCount: 4200000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUATXI4hQkpGKgFqfX18bXQAHpG1QVMBrAika0uTonCBiq2aLJwBzcxsmkRNKeZlJOkIyIed7Cz5aCOHvW4xo_XYNBqwXetEopFtX_WeJqI8MQGXquN3CGV6G2zDmPo1dHMpxYrBjI-KpALX9KWhO5O8zqewqeQMQiPffNDT_ZKer1wLh54aJ3BFxsObbbi60LlRxSFsDcgkaDJJtZ8uCc62QVXp3Vz5wVC0UJhXpjCl1LMBz3Xc4',
    verified: true,
    unreadCount: 0,
    notificationSetting: 'personalized',
    primaryCategory: 'Tech',
    tags: ['AI News', 'Hardware', 'Documentary', 'Tech History'],
    description: 'ColdFusion is an Australian science and technology documentary channel by Dagogo Altraide.',
    latestVideo: {
      id: 'v4',
      title: 'How Semiconductor Chips Rule The World',
      views: '890K views',
      publishedAt: '4 days ago',
      duration: '24:08',
      thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
    }
  },
  {
    id: 'ch-studiobinder',
    name: 'StudioBinder',
    handle: '@studiobinder',
    subscribers: '1.8M',
    subscribersCount: 1800000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDn8mcCcUXHsGpV7RoNVUIACDdJgc2vBDtJy5pD_v-HohEOMy6IQTUCm1DU-pWmP0BWie9LiZgDpmj1LR45oACCCzE6_NcU5KA8JAs8Bk9QdYA7JcgGYvbQIvvnxYuEqWO8S6-cIjKyUsCJsLXRqCrrqK9Io9p077uS64Qgif4szgbiYI09KXkbnGYlTnxFTcNuBwlNUdyQTap6o80Elr05Kk0RuKIs4hS-xdMMHuC9b8cCt1Wf98',
    verified: true,
    unreadCount: 0,
    notificationSetting: 'personalized',
    primaryCategory: 'Creative',
    tags: ['Filmmaking', 'Cinematography', 'Directing', 'Art'],
    description: 'Film production techniques, video essays, directing breakdowns and screenwriting guidance.',
    latestVideo: {
      id: 'v5',
      title: 'The Secret Color Grading Tricks of Master Cinematographers',
      views: '430K views',
      publishedAt: '5 days ago',
      duration: '16:45',
      thumbnailUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80'
    }
  },
  {
    id: 'ch-art-guild',
    name: 'Digital Painting Guild',
    handle: '@digitalartguild',
    subscribers: '890K',
    subscribersCount: 890000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQf2Pf0bIka3Qz27q99X8ADe6zANf5ofQcnWfYtfuxJX7NHyyZYUnB4lrkyuhYB0G_THtDmuFF5CxG8VFlBYeCdyhSg29EIrl-tdVah6KxqdjkVKbB5IuMDao4cP6jDfqPaTWoN5QJH21ST6wzUutfLHTY23roJRBgow6vBHVtOvAk_hEK0UElqrnj7dwuf6knFMZh3URHf7ddKzGl3g8MTOOswrbgENgIpNMYcUepfsq6EpfpGwM',
    verified: false,
    unreadCount: 2,
    notificationSetting: 'personalized',
    primaryCategory: 'Creative',
    tags: ['Digital Art', 'Concept Art', 'Illustration'],
    description: 'Daily tutorials, brush packs, speed painting, and concept art breakdowns.',
    latestVideo: {
      id: 'v6',
      title: 'Mastering Lighting in Digital Illustration',
      views: '120K views',
      publishedAt: '12 hours ago',
      duration: '14:20',
      thumbnailUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
      unread: true
    }
  },
  {
    id: 'ch-graphic-design',
    name: 'Graphic Design Central',
    handle: '@graphicdesigncentral',
    subscribers: '1.2M',
    subscribersCount: 1200000,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb9jhecKLxAJtPEDCJ9uYET4DoWLE6DwIJm4rDAaEHo6yYvYt3iVlXxmNCoBJlqUYc5R2OH-IiqvmbToIlpimi-Hf2KANgPG7do02gQv3aEsbM0Lu_TdRQ6T6Di-ATVluJ9I0aI5w2T6q6dFH3o8qZqnkOoa6Kv4Bma8_hGywBYfYPqxHctKzbXElUWiqfB81SHwUuO7hZ0nanvSftP4KV3FtXaTcWKwQRsTOOhe3YPKbsYiAl4eE',
    verified: true,
    unreadCount: 0,
    notificationSetting: 'none',
    primaryCategory: 'Creative',
    tags: ['Typography', 'UI/UX', 'Branding', 'Design'],
    description: 'Typography rules, brand identity case studies, and UI motion design mastery.',
    latestVideo: {
      id: 'v7',
      title: '10 Typography Rules Every Designer Breaks',
      views: '310K views',
      publishedAt: '1 week ago',
      duration: '11:05',
      thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80'
    }
  },
  {
    id: 'ch-fireship',
    name: 'Fireship',
    handle: '@fireship',
    subscribers: '3.1M',
    subscribersCount: 3100000,
    avatarUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80',
    verified: true,
    unreadCount: 1,
    notificationSetting: 'all',
    primaryCategory: 'Tech',
    tags: ['Code', 'Software', 'AI News', 'Web Dev'],
    description: 'High-intensity 100 second code tutorials and software engineering news.',
    latestVideo: {
      id: 'v8',
      title: 'React 19 in 100 Seconds',
      views: '1.2M views',
      publishedAt: '1 day ago',
      duration: '02:40',
      thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
      unread: true
    }
  },
  {
    id: 'ch-kurzgesagt',
    name: 'Kurzgesagt – In a Nutshell',
    handle: '@kurzgesagt',
    subscribers: '22.1M',
    subscribersCount: 22100000,
    avatarUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80',
    verified: true,
    unreadCount: 0,
    notificationSetting: 'all',
    primaryCategory: 'Science',
    tags: ['Space', 'Science', 'Animation', 'Physics'],
    description: 'Videos explaining things with optimistic nihilism. We are a small team who want to make science look beautiful.',
    latestVideo: {
      id: 'v9',
      title: 'What Happens If We Detonate All Nuclear Weapons At Once?',
      views: '6.4M views',
      publishedAt: '2 weeks ago',
      duration: '11:12',
      thumbnailUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80'
    }
  }
];

export const INITIAL_FOLDERS: Folder[] = [
  {
    id: 'folder-tech-science',
    name: 'Tech & Science',
    icon: 'science',
    subcategories: ['AI News', 'Space', 'Hardware'],
    activeSubcategory: 'AI News',
    channelIds: ['ch-veritasium', 'ch-mkbhd', 'ch-coldfusion', 'ch-fireship', 'ch-kurzgesagt'],
    isExpanded: true,
    themeColor: 'primary',
    badgeText: '3 Subcategories • 24 Channels'
  },
  {
    id: 'folder-creative-art',
    name: 'Creative & Art',
    icon: 'palette',
    subcategories: ['Filmmaking', 'Digital Art', 'Design'],
    activeSubcategory: 'All',
    channelIds: ['ch-studiobinder', 'ch-art-guild', 'ch-graphic-design'],
    isExpanded: false,
    themeColor: 'secondary',
    badgeText: '12 Channels • 2 new videos'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    channelId: 'ch-veritasium',
    channelName: 'Veritasium',
    channelAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9QTa8UBmLhh_4RvQuRVM4GA_Y0-c7LLYojoId1wh2zGEFOz1TfAscdSwAdDu_GYc2p3HPk3DVkcYLb1mPAd5vl9uA8-QXQmvWzlbmpiKSButaSXdsVg4wxoPxcfetsYImruLsU5YaXzOKYw1HTLzIxM0zK6XS3tI386MpZvgCOrwNsm41t-2mZqEdbY0zmklYHC9IdPH88IgJjocJhJD1lZxZ_wm2tnhEjqFZ2gnK1kwIv_t2FG8',
    videoTitle: 'The Infinite Hotel Paradox Explained',
    videoThumbnail: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=600&q=80',
    timeAgo: '2 hours ago',
    read: false
  },
  {
    id: 'notif-2',
    channelId: 'ch-fireship',
    channelName: 'Fireship',
    channelAvatar: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=200&q=80',
    videoTitle: 'React 19 in 100 Seconds',
    videoThumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    timeAgo: '1 day ago',
    read: false
  },
  {
    id: 'notif-3',
    channelId: 'ch-art-guild',
    channelName: 'Digital Painting Guild',
    channelAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQf2Pf0bIka3Qz27q99X8ADe6zANf5ofQcnWfYtfuxJX7NHyyZYUnB4lrkyuhYB0G_THtDmuFF5CxG8VFlBYeCdyhSg29EIrl-tdVah6KxqdjkVKbB5IuMDao4cP6jDfqPaTWoN5QJH21ST6wzUutfLHTY23roJRBgow6vBHVtOvAk_hEK0UElqrnj7dwuf6knFMZh3URHf7ddKzGl3g8MTOOswrbgENgIpNMYcUepfsq6EpfpGwM',
    videoTitle: 'Mastering Lighting in Digital Illustration',
    videoThumbnail: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
    timeAgo: '12 hours ago',
    read: false
  }
];
