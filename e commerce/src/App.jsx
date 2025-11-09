import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Notification from './components/Notification';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import { useAppStore } from './store/AppStore';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function Protected({ children }) {
  const { user } = useAppStore()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AdminOnly({ children }) {
  const { user } = useAppStore()
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />
  return children
}

// Layout component to wrap all pages
function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Notification />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default function App() {
  const { loadCart, loadUser } = useAppStore();

  // Load initial data
  useEffect(() => {
    loadUser();
    loadCart();
  }, [loadCart, loadUser]);

  return (
    <Elements stripe={stripePromise}>
      <Routes>
        <Route path="/" element={
          <Layout>
            <Catalog />
          </Layout>
        } />
        
        <Route path="/product/:id" element={
          <Layout>
            <ProductDetails />
          </Layout>
        } />
        
        <Route path="/cart" element={
          <Layout>
            <Cart />
          </Layout>
        } />
        
        <Route path="/checkout" element={
          <Protected>
            <Layout>
              <Checkout />
            </Layout>
          </Protected>
        } />
        
        <Route path="/login" element={
          <Layout>
            <Login />
          </Layout>
        } />
        
        <Route path="/register" element={
          <Layout>
            <Register />
          </Layout>
        } />
        
        <Route path="/profile" element={
          <Protected>
            <Layout>
              <Profile />
            </Layout>
          </Protected>
        } />
        
        <Route path="/orders" element={
          <Protected>
            <Layout>
              <Orders />
            </Layout>
          </Protected>
        } />
        
        <Route path="/admin/*" element={
          <AdminOnly>
            <Layout>
              <AdminDashboard />
            </Layout>
          </AdminOnly>
        } />
        
        <Route path="*" element={
          <Layout>
            <NotFound />
          </Layout>
        } />
      </Routes>
    </Elements>
  );
}