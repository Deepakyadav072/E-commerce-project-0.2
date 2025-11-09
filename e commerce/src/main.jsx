import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import './index.css';
import App from './App.jsx';
import { AppStoreProvider } from './store/AppStore.jsx';

// Initialize Stripe with your publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'your_publishable_key_here');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppStoreProvider>
        <Elements stripe={stripePromise}>
          <App />
        </Elements>
      </AppStoreProvider>
    </BrowserRouter>
  </StrictMode>
);