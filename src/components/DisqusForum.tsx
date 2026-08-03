import React, { Component, ErrorInfo, ReactNode } from 'react';
// @ts-ignore
import { DiscussionEmbed, CommentCount } from 'disqus-react';

// Polyfill/Intercept getComputedStyle to sanitize 'oklab(...)' colors for disqus parseColor parser
if (typeof window !== 'undefined' && !(window as any).__disqus_getComputedStyle_patched) {
  (window as any).__disqus_getComputedStyle_patched = true;
  const originalGetComputedStyle = window.getComputedStyle;
  window.getComputedStyle = function (elt: Element, pseudoElt?: string | null) {
    const style = originalGetComputedStyle.call(window, elt, pseudoElt);
    return new Proxy(style, {
      get(target, prop, receiver) {
        const val = Reflect.get(target, prop, receiver);
        if (typeof val === 'string' && val.includes('oklab')) {
          if (val.includes('/ 0.05') || val.includes('/0.05')) return 'rgba(255, 255, 255, 0.05)';
          if (val.includes('/ 0.1') || val.includes('/0.1')) return 'rgba(255, 255, 255, 0.1)';
          if (val.includes('/ 0.2') || val.includes('/0.2')) return 'rgba(255, 255, 255, 0.2)';
          return 'rgb(24, 24, 23)';
        }
        return typeof val === 'function' ? val.bind(target) : val;
      }
    });
  };
}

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
    <section className="mt-16 border-t pt-10 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
      <div className="rounded-2xl p-6 sm:p-8 shadow-xl" style={{ backgroundColor: '#181817', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <div className="flex items-center justify-between gap-3 mb-6 pb-4 flex-wrap" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-orange-400 text-2xl">forum</span>
            <div>
              <h3 className="text-xl font-bold text-white">Community Discussion</h3>
              <p className="text-xs text-gray-400 mt-0.5">Share feedback and discuss YouTube subscription tools with the community</p>
            </div>
          </div>
          <div className="text-xs font-semibold text-orange-400 px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', border: '1px solid rgba(249, 115, 22, 0.2)' }}>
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
        <div className="rounded-xl p-4 min-h-[200px]" style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
          <DisqusErrorBoundary>
            <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
          </DisqusErrorBoundary>
        </div>
      </div>
    </section>
  );
};

