"use client";

import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface TopHeaderProps {
  title: string;
  showBack?: boolean;
  right?: ReactNode;
}

export default function TopHeader({ title, showBack, right }: TopHeaderProps) {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center border-b border-white/10 bg-black/90 px-4 backdrop-blur-md pt-safe">
      <div className="flex w-10 justify-start">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="text-white/70 active:text-white"
            aria-label="뒤로가기"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
        )}
      </div>
      <h1 className="flex-1 text-center text-lg font-semibold">{title}</h1>
      <div className="flex w-10 justify-end">{right}</div>
    </header>
  );
}
