import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingBag,
  ShoppingCart,
  PackageCheck,
  LogIn,
  LogOut,
  Activity
} from 'lucide-react';
import { selectCartTotals } from '../store/cartSlice';
import { logout } from '../store/authSlice';

export default function Navbar({ showTelemetry, onToggleTelemetry }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const { itemCount } = useSelector(selectCartTotals);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const logsCount = useSelector((state) => state.telemetry.logs.length);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <div className="brand-icon">
          <ShoppingBag size={21} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800 }}>NovaStore</h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Redux Toolkit E-Commerce Platform
          </p>
        </div>
      </Link>

      <nav className="nav-links" aria-label="Primary Navigation">
        <Link to="/" className={`btn ${location.pathname === '/' ? 'btn-primary' : ''}`}>
          Catalog
        </Link>

        <Link to="/cart" className={`btn ${location.pathname === '/cart' ? 'btn-primary' : ''}`}>
          <ShoppingCart size={16} />
          Cart ({itemCount})
        </Link>

        <Link to="/orders" className={`btn ${location.pathname === '/orders' ? 'btn-primary' : ''}`}>
          <PackageCheck size={16} />
          Orders
        </Link>

        <button
          type="button"
          className={`btn ${showTelemetry ? 'btn-primary' : ''}`}
          onClick={onToggleTelemetry}
          title="Inspect Redux Custom Middleware Action Log"
        >
          <Activity size={16} />
          Redux Log ({logsCount})
        </button>

        {isAuthenticated ? (
          <button type="button" className="btn btn-danger" onClick={() => dispatch(logout())}>
            <LogOut size={15} />
            {user?.username} (Logout)
          </button>
        ) : (
          <Link to="/login" className="btn btn-emerald">
            <LogIn size={16} />
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}
