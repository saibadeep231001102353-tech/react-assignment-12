import { createSelector, createSlice } from '@reduxjs/toolkit';

export const COUPON_CODES = {
  SAVE10: 10,
  NOVA20: 20,
  STUDENT15: 15
};

const TAX_RATE = 0.18;

const defaultState = {
  items: [], // { id, title, price, image, category, quantity }
  couponCode: '',
  discountPercent: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: defaultState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: 1
        });
      }
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((entry) => entry.id === id);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((entry) => entry.id !== id);
      } else {
        item.quantity = quantity;
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    applyCoupon(state, action) {
      const code = String(action.payload || '').trim().toUpperCase();
      if (COUPON_CODES[code]) {
        state.couponCode = code;
        state.discountPercent = COUPON_CODES[code];
      } else {
        state.couponCode = '';
        state.discountPercent = 0;
      }
    },
    clearCoupon(state) {
      state.couponCode = '';
      state.discountPercent = 0;
    },
    clearCart(state) {
      state.items = [];
      state.couponCode = '';
      state.discountPercent = 0;
    }
  }
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  clearCoupon,
  clearCart
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCoupon = (state) => ({
  code: state.cart.couponCode,
  discountPercent: state.cart.discountPercent
});

export const selectCartTotals = createSelector(
  [selectCartItems, (state) => state.cart.discountPercent],
  (items, discountPercent) => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountAmount = subtotal * (discountPercent / 100);
    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const taxAmount = discountedSubtotal * TAX_RATE;
    const finalPrice = discountedSubtotal + taxAmount;

    return {
      itemCount,
      subtotal: Number(subtotal.toFixed(2)),
      discountPercent,
      discountAmount: Number(discountAmount.toFixed(2)),
      taxAmount: Number(taxAmount.toFixed(2)),
      finalPrice: Number(finalPrice.toFixed(2))
    };
  }
);

export default cartSlice.reducer;
