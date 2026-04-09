import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API = "http://localhost:5000/products";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await fetch(API);
  return res.json();
});

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id) => {
    const res = await fetch(`${API}/${id}`);
    return res.json();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    selected: null, 
    status: "idle",
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "success";
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selected = action.payload;
      });
  },
});

export default productsSlice.reducer;




