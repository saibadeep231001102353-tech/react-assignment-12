import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Minus, Plus, Trash2, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import {
  applyCoupon,
  clearCoupon,
  COUPON_CODES,
  removeFromCart,
  selectCartCoupon,
  selectCartItems,
  selectCartTotals,
  updateQuantity
} from '../store/cartSlice';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const coupon = useSelector(selectCartCoupon);

  const [couponInput, setCouponInput] = useState(coupon.code || '');
  const [couponMessage, setCouponMessage] = useState('');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const normalized = couponInput.trim().toUpperCase();
    if (!normalized) return;
    if (COUPON_CODES[normalized]) {
      dispatch(applyCoupon(normalized));
      setCouponMessage(`Coupon ${normalized} applied (${COUPON_CODES[normalized]}% off)!`);
    } else {
      dispatch(clearCoupon());
      setCouponMessage('Invalid code. Try SAVE10, STUDENT15, or NOVA20.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="state-box">
        <ShoppingBag size={42} color="#64748b" />
        <h2 style={{ margin: 0 }}>Your Cart is Empty</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Add products from the catalog — your cart is automatically persisted across refreshes.
        </p>
        <Link to="/" className="btn btn-primary">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ margin: 0 }}>Shopping Cart ({totals.itemCount} items)</h2>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              padding: '14px',
              background: 'rgba(8, 11, 20, 0.65)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: '1 1 240px' }}>
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  background: '#fff',
                  borderRadius: '8px',
                  padding: '6px'
                }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{item.title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                  ${item.price.toFixed(2)} each
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                className="btn"
                aria-label="Decrease quantity"
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                }
              >
                <Minus size={14} />
              </button>
              <strong style={{ minWidth: '28px', textAlign: 'center' }}>{item.quantity}</strong>
              <button
                type="button"
                className="btn"
                aria-label="Increase quantity"
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                }
              >
                <Plus size={14} />
              </button>

              <strong style={{ minWidth: '80px', textAlign: 'right' }}>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>

              <button
                type="button"
                className="btn btn-danger"
                aria-label="Remove item"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className="panel">
        <h3 style={{ marginTop: 0 }}>Order Summary</h3>

        <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <input
            type="text"
            className="control"
            placeholder="Promo code (SAVE10, NOVA20)"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
          />
          <button type="submit" className="btn">
            <Tag size={14} /> Apply
          </button>
        </form>
        {couponMessage && (
          <p style={{ fontSize: '0.8rem', color: '#a5b4fc', marginTop: 0 }}>{couponMessage}</p>
        )}

        <div className="summary-row">
          <span>Subtotal</span>
          <span>${totals.subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Discount ({totals.discountPercent}%)</span>
          <span style={{ color: '#34d399' }}>-${totals.discountAmount.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Estimated Tax (18% GST)</span>
          <span>${totals.taxAmount.toFixed(2)}</span>
        </div>
        <div className="summary-row summary-total">
          <span>Final Total</span>
          <span>${totals.finalPrice.toFixed(2)}</span>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout <ArrowRight size={16} />
        </button>
      </aside>
    </div>
  );
}
