import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import logo from './src/logo.jpg';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const favicon = document.querySelector("link[rel='icon']") || document.createElement('link');
favicon.setAttribute('rel', 'icon');
favicon.setAttribute('type', 'image/jpeg');
favicon.setAttribute('href', logo);
document.head.appendChild(favicon);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
