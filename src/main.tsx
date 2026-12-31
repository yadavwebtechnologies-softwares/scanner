import React from 'react';
import { createRoot } from 'react-dom/client';
import { installStorageGuard } from '@/services/storageGuard';

// Install the zero-storage guard before anything else runs.
installStorageGuard();

function App() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: '2rem auto',
        padding: '0 1rem',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <h1>Document Scanner</h1>
      <p>App shell is running. Storage guard is active.</p>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
