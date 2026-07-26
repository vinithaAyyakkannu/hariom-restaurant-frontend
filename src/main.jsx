import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import "./responsive.css";
import App from './App.jsx';
import { CartProvider } from './context/CartContext';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <App />
         <ToastContainer
        position="top-right"
        autoClose={3000}
    />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
);