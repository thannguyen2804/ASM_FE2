import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState,
    devTools: false,
  });
}
