"use client";

import { useEffect, useRef } from "react";
import { Provider, useSelector } from "react-redux";
import { selectCartItems } from "@/store/cartSlice";
import { makeStore } from "@/store/store";

const CART_STORAGE_KEY = "moc_cart";

function CartPersistence({ children }) {
  const items = useSelector(selectCartItems);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return children;
}

export default function ReduxProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) {
    let savedItems = [];
    if (typeof window !== "undefined") {
      try {
        const parsed = JSON.parse(
          window.localStorage.getItem(CART_STORAGE_KEY) ?? "[]",
        );
        if (Array.isArray(parsed)) savedItems = parsed;
      } catch {
        savedItems = [];
      }
    }
    storeRef.current = makeStore({
      cart: { items: savedItems },
    });
  }

  return (
    <Provider store={storeRef.current}>
      <CartPersistence>{children}</CartPersistence>
    </Provider>
  );
}
