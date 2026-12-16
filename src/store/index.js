import { configureStore, createSlice } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import authReducer from './authSlice';
import ordersReducer from './ordersSlice';

const PERSIST_KEY = 'novastore_redux_state_v1';

const telemetrySlice = createSlice({
  name: 'telemetry',
  initialState: {
    logs: []
  },
  reducers: {
    recordActionLog(state, action) {
      state.logs.unshift(action.payload);
      if (state.logs.length > 30) {
        state.logs.pop();
      }
    }
  }
});

const { recordActionLog } = telemetrySlice.actions;

// Custom Redux middleware inspecting dispatched actions for analytics & debugging
export const analyticsMiddleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  if (action.type && action.type !== 'telemetry/recordActionLog') {
    storeApi.dispatch(
      recordActionLog({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: action.type,
        timestamp: new Date().toLocaleTimeString()
      })
    );
  }
  return result;
};

export function loadPersistedState() {
  if (typeof localStorage === 'undefined') return undefined;
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function createAppStore(preloadedState) {
  const store = configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
      auth: authReducer,
      orders: ordersReducer,
      telemetry: telemetrySlice.reducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(analyticsMiddleware)
  });

  if (typeof localStorage !== 'undefined') {
    store.subscribe(() => {
      try {
        const state = store.getState();
        localStorage.setItem(
          PERSIST_KEY,
          JSON.stringify({
            cart: state.cart,
            auth: {
              user: state.auth.user,
              isAuthenticated: state.auth.isAuthenticated,
              status: 'idle',
              error: null
            },
            orders: {
              history: state.orders.history,
              latestOrder: state.orders.latestOrder,
              status: 'idle',
              error: null
            }
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    });
  }

  return store;
}

export const store = createAppStore(loadPersistedState());
