import React from 'react';
import ReactDOM from 'react-dom/client'; // This fixes 'ReactDOM is not defined'
import './index.css'; 
import App from './App'; // This fixes 'App is not defined'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);