// Entry point: bootstraps React and mounts the app.
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // StrictMode helps catch subtle issues during development.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Perf metrics: pass a callback to log or send to analytics, e.g.
// reportWebVitals(console.log)
// More: https://bit.ly/CRA-vitals
reportWebVitals();
