import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { RouterProvider } from 'react-router-dom';
import router from './route';
import { CartProvider } from './context/CartContext';   // 🛒 Cart Context
import { SearchProvider } from './context/SearchContext'; // 🔍 Search Context

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartProvider>   
      <SearchProvider>   {/* 👈 Add SearchProvider here */}
        <RouterProvider router={router} />
      </SearchProvider>
    </CartProvider>
  </React.StrictMode>
);

reportWebVitals();
