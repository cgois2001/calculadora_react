import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const title = "Calculadora";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App titulo={title}/>
  </React.StrictMode>
);