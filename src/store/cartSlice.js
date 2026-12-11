"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addItem(state, action) {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    changeQuantity(state, action) {
      const item = state.items.find(
        (cartItem) => cartItem.id === action.payload.productId,
      );
      if (!item) return;

      item.quantity += action.payload.amount;
      if (item.quantity <= 0) {
        state.items = state.items.filter(
          (cartItem) => cartItem.id !== action.payload.productId,
        );
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { hydrateCart, addItem, changeQuantity, clearCart } =
  cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

export default cartSlice.reducer;
