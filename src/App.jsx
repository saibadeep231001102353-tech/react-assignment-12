import { useEffect, useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { fetchProducts } from './store/productsSlice';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import StorePage from './pages/StorePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';

export default function App() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.products.status);
  const logs = useSelector((state) => state.telemetry.logs);
  const [showTelemetry, setShowTelemetry] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <HashRouter>
      <div className="app-shell">
        <Navbar
          showTelemetry={showTelemetry}
          onToggleTelemetry={() => setShowTelemetry((prev) => !prev)}
        />

        <Routes>
          <Route path="/" element={<StorePage />} />
          <Route path="/product/:productId" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            }
          />
        </Routes>

        {showTelemetry && (
          <aside className="telemetry-drawer" aria-label="Redux Custom Middleware Action Log">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong style={{ fontSize: '0.86rem' }}>Redux Middleware Action Log</strong>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 8px' }}
                onClick={() => setShowTelemetry(false)}
              >
                <X size={14} />
              </button>
            </div>
            {logs.map((entry) => (
              <div
                key={entry.id}
                style={{
                  fontSize: '0.76rem',
                  padding: '6px 8px',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}
              >
                <code style={{ color: '#a5b4fc' }}>{entry.type}</code>
                <span style={{ color: 'var(--text-muted)' }}>{entry.timestamp}</span>
              </div>
            ))}
          </aside>
        )}

        <footer className="footer">
          NovaStore • React Assignment 12 (Redux Toolkit) • Submitted by Saibadeep Mullick (Roll: 231001102353)
        </footer>
      </div>
    </HashRouter>
  );
}
