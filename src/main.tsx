import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Handle cross-origin third-party script errors (such as Disqus SDK load errors) gracefully
if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    if (
      event.message === 'Script error.' ||
      (event.filename && (event.filename.includes('disqus') || event.filename.includes('disquscdn')))
    ) {
      console.warn('Intercepted third-party script error:', event.message, event.filename);
      // Prevent unhandled script error from breaking app runtime reporting
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

