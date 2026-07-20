import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "./productAPI";
import { fetchCategoryProducts } from "../categories/categoryAPI";

const initialState = {
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
})

.addCase(fetchCategoryProducts.pending, (state) => {
  state.loading = true;
})

.addCase(fetchCategoryProducts.fulfilled, (state, action) => {
  state.loading = false;
  state.products = action.payload;
})

.addCase(fetchCategoryProducts.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;
});
  },
});

export default productSlice.reducer;