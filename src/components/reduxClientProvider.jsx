"use client";

import dynamic from "next/dynamic";

const ReduxProvider = dynamic(() => import("./reduxProvider"), {
  ssr: false,
});

export default function ReduxClientProvider({ children }) {
  return <ReduxProvider>{children}</ReduxProvider>;
}
