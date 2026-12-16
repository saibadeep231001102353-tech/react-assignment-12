import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';
import { FALLBACK_PRODUCTS } from '../data/fallbackProducts';

export const productsAdapter = createEntityAdapter({
  selectId: (product) => product.id
});

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ simulateError = false } = {}, { rejectWithValue }) => {
    if (simulateError) {
      return rejectWithValue('Simulated API failure while connecting to Fake Store API.');
    }

    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`Fake Store API returned HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error('Empty catalog received from Fake Store API.');
      }
      return { items: data, source: 'fakestore-api' };
    } catch {
      // Graceful fallback for offline/restricted environments
      return { items: FALLBACK_PRODUCTS, source: 'fallback-catalog' };
    }
  }
);

const initialState = productsAdapter.getInitialState({
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  source: 'fakestore-api',
  filters: {
    search: '',
    category: 'all',
    sortBy: 'featured',
    maxPrice: 1200
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.filters.search = action.payload;
    },
    setCategoryFilter(state, action) {
      state.filters.category = action.payload;
    },
    setSortBy(state, action) {
      state.filters.sortBy = action.payload;
    },
    setMaxPrice(state, action) {
      state.filters.maxPrice = action.payload;
    },
    resetFilters(state) {
      state.filters = { search: '', category: 'all', sortBy: 'featured', maxPrice: 1200 };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.source = action.payload.source;
        productsAdapter.setAll(state, action.payload.items);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message || 'Failed to load products.';
      });
  }
});

export const {
  setSearchQuery,
  setCategoryFilter,
  setSortBy,
  setMaxPrice,
  resetFilters
} = productsSlice.actions;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById
} = productsAdapter.getSelectors((state) => state.products);

export const selectProductFilters = (state) => state.products.filters;

export const selectCategories = createSelector([selectAllProducts], (products) => {
  return Array.from(new Set(products.map((p) => p.category))).sort();
});

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectProductFilters],
  (products, filters) => {
    const query = filters.search.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (filters.category !== 'all' && product.category !== filters.category) return false;
      if (product.price > filters.maxPrice) return false;
      if (query) {
        const text = `${product.title} ${product.description} ${product.category}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (filters.sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    if (filters.sortBy === 'rating-desc') {
      return [...filtered].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }
    return filtered;
  }
);

export default productsSlice.reducer;
