import React from 'react';
// @ts-ignore
import { DiscussionEmbed } from 'disqus-react';

export const DisqusForum: React.FC = () => {
  const disqusShortname = 'youtube-improved';
  const disqusConfig = {
    url: typeof window !== 'undefined' ? window.location.href : 'https://youtube-improved.app',
    identifier: 'youtube-improved-main-forum',
    title: 'YouTube Subscriptions Community Discussion',
    language: 'zh_TW',
  };

  return (
    <section className="mt-16 border-t border-white/10 pt-10 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#181817] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <span className="material-symbols-outlined text-orange-400 text-2xl">forum</span>
          <div>
            <h3 className="text-xl font-bold text-white">Community Discussion / 社區討論</h3>
            <p className="text-xs text-gray-400 mt-0.5">Share feedback and discuss YouTube subscription tools with the community</p>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 min-h-[200px]">
          <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
        </div>
      </div>
    </section>
  );
};
