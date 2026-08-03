import React, { Component, ErrorInfo, ReactNode } from 'react';
// @ts-ignore
import { DiscussionEmbed, CommentCount } from 'disqus-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class DisqusErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Disqus embed error intercepted:', error, errorInfo);
  }

  public componentDidMount() {
    window.addEventListener('error', this.handleGlobalError, true);
  }

  public componentWillUnmount() {
    window.removeEventListener('error', this.handleGlobalError, true);
  }

  private handleGlobalError = (event: ErrorEvent) => {
    if (
      event.message === 'Script error.' ||
      (event.filename && (event.filename.includes('disqus') || event.filename.includes('disquscdn')))
    ) {
      // Intercept and prevent bubbling
      event.preventDefault();
      event.stopPropagation();
    }
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-8 text-gray-400 text-sm">
          <p className="mb-2">Unable to load discussion forum at this time.</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-colors cursor-pointer"
          >
            Retry Loading Comments
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export const DisqusForum: React.FC = () => {
  const disqusShortname = 'youtube-improved';
  const disqusConfig = {
    url: typeof window !== 'undefined' ? window.location.href : 'https://youtube-improved.app',
    identifier: 'youtube-improved-main-forum',
    title: 'YouTube Subscriptions Community Discussion',
    language: 'en',
  };

  return (
    <section className="mt-16 border-t border-white/10 pt-10 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#181817] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-orange-400 text-2xl">forum</span>
            <div>
              <h3 className="text-xl font-bold text-white">Community Discussion</h3>
              <p className="text-xs text-gray-400 mt-0.5">Share feedback and discuss YouTube subscription tools with the community</p>
            </div>
          </div>
          <div className="text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm">chat_bubble</span>
            <DisqusErrorBoundary>
              <CommentCount
                shortname={disqusShortname}
                config={disqusConfig}
              >
                Comments
              </CommentCount>
            </DisqusErrorBoundary>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 min-h-[200px]">
          <DisqusErrorBoundary>
            <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
          </DisqusErrorBoundary>
        </div>
      </div>
    </section>
  );
};

