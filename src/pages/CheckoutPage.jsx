import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, CreditCard } from 'lucide-react';
import { selectCartItems, selectCartTotals } from '../store/cartSlice';
import { submitOrder } from '../store/ordersSlice';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const user = useSelector((state) => state.auth.user);
  const { status } = useSelector((state) => state.orders);

  const [fullName, setFullName] = useState(user?.username || 'Saibadeep Mullick');
  const [address, setAddress] = useState('Sector V, Salt Lake, Kolkata - 700091');
  const [paymentMode, setPaymentMode] = useState('UPI / Instant Pay');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (confirmedOrder) {
    return (
      <div className="state-box" style={{ maxWidth: '620px', margin: '24px auto' }}>
        <CheckCircle2 size={52} color="#10b981" />
        <h2 style={{ margin: 0 }}>Order Confirmed!</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Order <strong>{confirmedOrder.orderId}</strong> has been placed successfully for{' '}
          <strong>${confirmedOrder.totals.finalPrice.toFixed(2)}</strong>.
        </p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/orders')}>
            View Order History
          </button>
          <Link to="/" className="btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="state-box">
        <h3>Your cart is empty</h3>
        <Link to="/" className="btn btn-primary">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleCheckout = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      submitOrder({
        customer: { fullName, address, paymentMode },
        items,
        totals
      })
    );
    if (submitOrder.fulfilled.match(res)) {
      setConfirmedOrder(res.payload);
    }
  };

  return (
    <div className="cart-layout">
      <form className="panel" onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ margin: 0 }}>Checkout &amp; Shipping</h2>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
            Recipient Name
          </label>
          <input
            type="text"
            className="control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
            Delivery Address
          </label>
          <textarea
            className="control"
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '6px', color: 'var(--text-secondary)' }}>
            Payment Method
          </label>
          <select
            className="control"
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value)}
          >
            <option value="UPI / Instant Pay">UPI / Instant Pay</option>
            <option value="Credit / Debit Card">Credit / Debit Card</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-emerald"
          disabled={status === 'loading'}
          style={{ justifyContent: 'center', marginTop: '6px' }}
        >
          <CreditCard size={16} />
          {status === 'loading' ? 'Processing Payment...' : `Pay $${totals.finalPrice.toFixed(2)} & Place Order`}
        </button>
      </form>

      <aside className="panel">
        <h3 style={{ marginTop: 0 }}>Items ({totals.itemCount})</h3>
        {items.map((item) => (
          <div key={item.id} className="summary-row">
            <span style={{ maxWidth: '210px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {item.quantity}x {item.title}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="summary-row summary-total">
          <span>Total Payable</span>
          <span>${totals.finalPrice.toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
}
