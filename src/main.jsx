
import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const root = createRoot(document.getElementById('root'));

root.render(
  <div style={{ padding: 30, fontFamily: 'Arial' }}>
    <h2>Gifted Mind</h2>
    <p>Loading website...</p>
  </div>
);

import('./App.jsx')
  .then(({ default: App }) => {
    root.render(<App />);
  })
  .catch((error) => {
    root.render(
      <div style={{ padding: 25, color: 'red' }}>
        <h2>Website loading error</h2>
        <pre style={{ whiteSpace: 'pre-wrap' }}>
          {error.message}
        </pre>
      </div>
    );
  });

