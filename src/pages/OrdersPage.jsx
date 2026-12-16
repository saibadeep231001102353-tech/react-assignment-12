import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';

export default function OrdersPage() {
  const history = useSelector((state) => state.orders.history);

  if (history.length === 0) {
    return (
      <div className="state-box">
        <Package size={40} color="#64748b" />
        <h2 style={{ margin: 0 }}>No Orders Yet</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Completed checkouts will appear in your persisted order history.
        </p>
        <Link to="/" className="btn btn-primary">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ margin: 0 }}>Order History ({history.length})</h2>
      {history.map((order) => (
        <article key={order.orderId} className="panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
            <div>
              <strong style={{ fontSize: '1.05rem' }}>{order.orderId}</strong>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Placed on {new Date(order.placedAt).toLocaleString()} • {order.customer.paymentMode}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="cat-badge" style={{ background: 'rgba(16,185,129,0.16)', color: '#34d399' }}>
                {order.status}
              </span>
              <div style={{ fontWeight: 800, marginTop: '4px' }}>
                ${order.totals.finalPrice.toFixed(2)}
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {order.items.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0' }}>
                <span>
                  {item.quantity}x {item.title}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
