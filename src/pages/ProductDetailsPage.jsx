import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { selectProductById } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) => selectProductById(state, Number(productId)));

  if (!product) {
    return (
      <div className="state-box">
        <h3>Product Not Found</h3>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={15} /> Back to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="panel">
      <Link to="/" className="btn" style={{ marginBottom: '20px' }}>
        <ArrowLeft size={15} /> Back to Catalog
      </Link>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '28px',
          alignItems: 'center'
        }}
      >
        <div
          style={{
            background: '#fff',
            borderRadius: '14px',
            padding: '28px',
            display: 'grid',
            placeItems: 'center',
            minHeight: '320px'
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ maxWidth: '100%', maxHeight: '280px', objectFit: 'contain' }}
          />
        </div>

        <div>
          <span className="cat-badge">{product.category}</span>
          <h2 style={{ margin: '12px 0', fontSize: '1.7rem' }}>{product.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', marginBottom: '14px' }}>
            <Star size={16} fill="#fbbf24" />
            <strong>{product.rating?.rate ?? '4.3'}</strong>
            <span style={{ color: 'var(--text-secondary)' }}>
              ({product.rating?.count ?? 120} customer ratings)
            </span>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{product.description}</p>

          <div style={{ fontSize: '1.8rem', fontWeight: 800, margin: '18px 0' }}>
            ${product.price.toFixed(2)}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => dispatch(addToCart(product))}
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>
            <Link to="/cart" className="btn">
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
