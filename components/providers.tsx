import { ClerkProvider } from "@clerk/nextjs";
import React from "react";
import MotionProvider from "./motion-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <MotionProvider>{children}</MotionProvider>
    </ClerkProvider>
  );
}
