import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts, fetchProductById } from "../api";

export const loadProducts = createAsyncThunk("products/loadAll", async () => {
  const r = await fetchProducts();
  if (!r.ok) throw new Error(r.error || "Failed to load products");
  return r.data;
});

export const loadProduct = createAsyncThunk("products/loadOne", async (id) => {
  const r = await fetchProductById(id);
  if (!r.ok) throw new Error(r.error || "Failed to load product");
  return r.data;
});

const slice = createSlice({
  name: "products",
  initialState: { list: [], current: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loadProducts.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(loadProducts.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(loadProduct.pending, (s) => { s.loading = true; s.error = null; s.current = null; })
      .addCase(loadProduct.fulfilled, (s, a) => { s.loading = false; s.current = a.payload; })
      .addCase(loadProduct.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  }
});

export default slice.reducer;
