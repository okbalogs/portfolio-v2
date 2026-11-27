import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used at build time by scripts/prerender.mjs to bake the page's HTML into
// dist/index.html, so crawlers and link previews see real content.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
