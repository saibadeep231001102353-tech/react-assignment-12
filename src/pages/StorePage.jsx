import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search, ShoppingCart, Star, RefreshCw, AlertTriangle, WifiOff } from 'lucide-react';
import {
  fetchProducts,
  resetFilters,
  selectCategories,
  selectFilteredProducts,
  selectProductFilters,
  setCategoryFilter,
  setMaxPrice,
  setSearchQuery,
  setSortBy
} from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';

export default function StorePage() {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);
  const filters = useSelector(selectProductFilters);
  const { status, error, source } = useSelector((state) => state.products);
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 900);
  };

  return (
    <div>
      <section className="panel" style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '14px'
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Product Discovery</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Source: {source === 'fakestore-api' ? 'Fake Store REST API' : 'Offline Fallback Catalog'} •{' '}
              {products.length} products shown
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn"
              onClick={() => dispatch(fetchProducts({ simulateError: false }))}
            >
              <RefreshCw size={15} /> Reload API
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => dispatch(fetchProducts({ simulateError: true }))}
            >
              <WifiOff size={15} /> Simulate API Failure
            </button>
          </div>
        </div>

        <div className="filter-grid" style={{ marginBottom: 0 }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              type="text"
              className="control"
              style={{ paddingLeft: '36px' }}
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
          </div>

          <select
            className="control"
            value={filters.category}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="control"
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Top Rated</option>
          </select>

          <div>
            <label style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              Max Price: ${filters.maxPrice}
            </label>
            <input
              type="range"
              min="25"
              max="1200"
              step="25"
              value={filters.maxPrice}
              onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
              style={{ width: '100%' }}
            />
          </div>

          <button type="button" className="btn" onClick={() => dispatch(resetFilters())}>
            Reset
          </button>
        </div>
      </section>

      {status === 'loading' ? (
        <div className="state-box">
          <div className="spinner" />
          <p style={{ margin: 0 }}>Fetching normalized product catalog via createAsyncThunk...</p>
        </div>
      ) : status === 'failed' ? (
        <div className="state-box">
          <AlertTriangle size={36} color="#fb7185" />
          <h3 style={{ margin: 0 }}>API Request Failed</h3>
          <p style={{ margin: 0, color: '#fda4af' }}>{error}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(fetchProducts({ simulateError: false }))}
          >
            <RefreshCw size={15} /> Retry Fetch
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="state-box">
          <h3 style={{ margin: 0 }}>No Matching Products</h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Try widening your price slider or clearing search filters.
          </p>
          <button type="button" className="btn" onClick={() => dispatch(resetFilters())}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <Link to={`/product/${product.id}`} className="product-thumb">
                <img src={product.image} alt={product.title} loading="lazy" />
              </Link>

              <div className="product-body">
                <span className="cat-badge">{product.category}</span>
                <Link to={`/product/${product.id}`}>
                  <h3 className="product-title">{product.title}</h3>
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#fbbf24' }}>
                  <Star size={14} fill="#fbbf24" />
                  <span>{product.rating?.rate ?? '4.2'}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    ({product.rating?.count ?? 100} reviews)
                  </span>
                </div>

                <div className="product-footer">
                  <strong style={{ fontSize: '1.12rem' }}>${product.price.toFixed(2)}</strong>
                  <button
                    type="button"
                    className={`btn ${addedId === product.id ? 'btn-emerald' : 'btn-primary'}`}
                    onClick={() => handleAdd(product)}
                  >
                    <ShoppingCart size={15} />
                    {addedId === product.id ? 'Added!' : 'Add'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
