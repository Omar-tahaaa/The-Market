import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../utils/api";

const initialState = {
  productsData: [],
  productsStatus: "idle",
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (limit, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
      const data = await res.json();
      return data.products;
    } catch (error) {
      throw new Error("Failed to fetch products");
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        state.productsStatus = "LOADING";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productsData = action.payload;
        state.productsStatus = "SUCCESSED";
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.productsStatus = "FAILED";
        state.error = action.payload;
      });
  },
});

export default productsSlice.reducer;
