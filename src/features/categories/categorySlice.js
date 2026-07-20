import { createSlice } from "@reduxjs/toolkit";
import {
  fetchCategories,
} from "./categoryAPI";

const initialState = {
  categories: [],
  selectedCategory: "",
  loading: false,
  error: null,
};

const categorySlice = createSlice({
  name: "categories",

  initialState,

  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })

      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedCategory,
} = categorySlice.actions;

export default categorySlice.reducer;