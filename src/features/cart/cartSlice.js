import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingProduct = state.cartItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });
      }

      state.totalQuantity += 1;
      state.totalPrice += product.price;
    },

    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (p) => p.id === action.payload
      );

      if (item) {
        item.quantity += 1;
        state.totalQuantity += 1;
        state.totalPrice += item.price;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (p) => p.id === action.payload
      );

      if (!item) return;

      item.quantity -= 1;
      state.totalQuantity -= 1;
      state.totalPrice -= item.price;

      if (item.quantity === 0) {
        state.cartItems = state.cartItems.filter(
          (p) => p.id !== action.payload
        );
      }
    },

    removeFromCart: (state, action) => {
      const item = state.cartItems.find(
        (p) => p.id === action.payload
      );

      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.totalPrice -= item.quantity * item.price;

      state.cartItems = state.cartItems.filter(
        (p) => p.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;