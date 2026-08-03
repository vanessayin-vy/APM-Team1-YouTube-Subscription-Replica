import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Handle cross-origin third-party script errors (such as Disqus SDK load errors) gracefully
if (typeof window !== 'undefined') {
  window.onerror = (message, source) => {
    if (
      message === 'Script error.' ||
      (typeof message === 'string' && message.includes('Script error')) ||
      (source && (source.includes('disqus') || source.includes('disquscdn')))
    ) {
      console.warn('Intercepted third-party script error:', message, source);
      return true; // Returning true prevents the error from propagating to browser error overlay/harness
    }
    return false;
  };

  window.addEventListener(
    'error',
    (event) => {
      if (
        event.message === 'Script error.' ||
        (event.filename && (event.filename.includes('disqus') || event.filename.includes('disquscdn')))
      ) {
        console.warn('Intercepted window error event:', event.message, event.filename);
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true,
  );

  window.addEventListener('unhandledrejection', (event) => {
    if (
      event.reason &&
      (event.reason.message === 'Script error.' ||
        (typeof event.reason === 'string' && event.reason.includes('Script error')))
    ) {
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

