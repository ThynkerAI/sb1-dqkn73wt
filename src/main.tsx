import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { CheckoutProvider } from './contexts/CheckoutContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CheckoutProvider>
      <App />
    </CheckoutProvider>
  </StrictMode>
);
