import { describe, expect, it } from 'vitest';
import cartReducer, {
  addToCart,
  applyCoupon,
  removeFromCart,
  selectCartTotals,
  updateQuantity
} from '../cartSlice';
import productsReducer, {
  fetchProducts,
  selectFilteredProducts,
  setCategoryFilter,
  setSearchQuery
} from '../productsSlice';
import { createAppStore } from '../index';

describe('NovaStore Redux Toolkit Store', () => {
  it('handles cart additions, quantity updates, coupon discounts, and memoized totals', () => {
    let cartState = cartReducer(undefined, { type: '@@INIT' });
    cartState = cartReducer(
      cartState,
      addToCart({ id: 1, title: 'SSD Drive', price: 100, image: '', category: 'electronics' })
    );
    cartState = cartReducer(cartState, updateQuantity({ id: 1, quantity: 2 }));
    cartState = cartReducer(cartState, applyCoupon('NOVA20'));

    const totals = selectCartTotals({ cart: cartState });
    expect(totals.itemCount).toBe(2);
    expect(totals.subtotal).toBe(200);
    expect(totals.discountAmount).toBe(40);
    expect(totals.taxAmount).toBe(28.8);
    expect(totals.finalPrice).toBe(188.8);

    cartState = cartReducer(cartState, removeFromCart(1));
    expect(cartState.items).toHaveLength(0);
  });

  it('normalizes products and filters them via memoized selectors', async () => {
    const store = createAppStore();
    await store.dispatch(fetchProducts({ simulateError: false }));

    let state = store.getState();
    expect(state.products.status).toBe('succeeded');
    expect(state.products.ids.length).toBeGreaterThan(0);

    store.dispatch(setCategoryFilter('electronics'));
    store.dispatch(setSearchQuery('ssd'));
    state = store.getState();

    const filtered = selectFilteredProducts(state);
    expect(filtered.every((p) => p.category === 'electronics')).toBe(true);
    expect(filtered.some((p) => p.title.toLowerCase().includes('ssd'))).toBe(true);
  });

  it('handles simulated API failure in extraReducers and logs middleware actions', async () => {
    const store = createAppStore();
    await store.dispatch(fetchProducts({ simulateError: true }));

    const state = store.getState();
    expect(state.products.status).toBe('failed');
    expect(state.products.error).toContain('Simulated API failure');
    expect(state.telemetry.logs.some((log) => log.type === 'products/fetchProducts/rejected')).toBe(
      true
    );
  });
});
