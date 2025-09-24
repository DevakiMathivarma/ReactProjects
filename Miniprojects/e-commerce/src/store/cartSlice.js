import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "ecom.cart.v1";

const initialState = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { items: [] }; // items: [{ productId, title, price, qty, image }]
})();

const slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      const existing = state.items.find((it) => it.productId === p.productId);
      if (existing) existing.qty = Math.min(99, existing.qty + (p.qty || 1));
      else state.items.unshift({ ...p, qty: p.qty || 1 });
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((it) => it.productId !== action.payload);
    },
    updateQty(state, action) {
      const { productId, qty } = action.payload;
      const it = state.items.find((x) => x.productId === productId);
      if (it) it.qty = Math.max(1, Math.min(99, qty));
    },
    clearCart(state) {
      state.items = [];
    }
  }
});

export const { addToCart, removeFromCart, updateQty, clearCart } = slice.actions;

// persist to localStorage on changes
export function persistCartMiddleware({ getState }) {
  return (next) => (action) => {
    const result = next(action);
    try {
      const state = getState().cart;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to persist cart", e);
    }
    return result;
  };
}

export default slice.reducer;
