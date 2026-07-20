import { createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts } from "../../services/productService";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      const response = await getProducts();

      return response.products;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);