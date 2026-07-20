import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  getCategories,
  getProductsByCategory,
} from "../../services/productService";

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, thunkAPI) => {
    try {
      return await getCategories();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchCategoryProducts = createAsyncThunk(
  "categories/fetchCategoryProducts",
  async (category, thunkAPI) => {
    try {
      const response = await getProductsByCategory(category);

      return response.products;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);