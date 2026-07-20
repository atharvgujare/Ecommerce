import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "../features/search/searchSlice";
import productReducer from "../features/products/productSlice";
import categoryReducer from "../features/categories/categorySlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    categories: categoryReducer,
    cart: cartReducer,
     search: searchReducer,
     auth: authReducer,
  },
});