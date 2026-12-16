import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { clearCart } from './cartSlice';

export const submitOrder = createAsyncThunk(
  'orders/submitOrder',
  async ({ customer, items, totals }, { dispatch }) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const newOrder = {
      orderId: `NV-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAt: new Date().toISOString(),
      customer,
      items,
      totals,
      status: 'Confirmed'
    };
    dispatch(clearCart());
    return newOrder;
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    history: [],
    latestOrder: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearLatestOrder(state) {
      state.latestOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.latestOrder = action.payload;
        state.history.unshift(action.payload);
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Order submission failed.';
      });
  }
});

export const { clearLatestOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
