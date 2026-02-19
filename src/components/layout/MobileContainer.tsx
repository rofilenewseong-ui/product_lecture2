"use client";

import { ReactNode } from "react";

export default function MobileContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-mobile bg-black">
      {children}
    </div>
  );
}
