import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn } from 'lucide-react';
import { loginUser } from '../store/authSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useSelector((state) => state.auth);

  const [username, setUsername] = useState('saibadeep');
  const [password, setPassword] = useState('Nova@2026');

  const redirectTo = location.state?.from || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(res)) {
      navigate(redirectTo, { replace: true });
    }
  };

  return (
    <div className="panel" style={{ maxWidth: '440px', margin: '36px auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <ShieldCheck size={24} color="#10b981" />
        <h2 style={{ margin: 0 }}>Customer Sign In</h2>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 0 }}>
        Sign in to access protected checkout and order history views.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
            Username
          </label>
          <input
            type="text"
            className="control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
            Password
          </label>
          <input
            type="password"
            className="control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: '#fda4af', margin: 0, fontSize: '0.85rem' }}>{error}</p>}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === 'loading'}
          style={{ justifyContent: 'center' }}
        >
          <LogIn size={16} />
          {status === 'loading' ? 'Signing in...' : 'Sign In & Continue'}
        </button>
      </form>
    </div>
  );
}
