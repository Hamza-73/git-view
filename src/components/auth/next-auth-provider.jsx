"use client";
//this component is made becuase in nextjs approuter the _app.js doesnot work that's why we are making a client component that wrapping the provider in layout.jsx
import { SessionProvider } from "next-auth/react";

export default function NextAuthProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
