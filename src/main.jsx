import React from 'react';
import { createRoot } from 'react-dom/client';
import { StuffProvider } from './StuffContext.jsx';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StuffProvider>
      <App />
    </StuffProvider>
  </React.StrictMode>
);
