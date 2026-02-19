"use client";

import Link from "next/link";

export default function HologramPage({
  params,
}: {
  params: { petId: string };
}) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-black text-center">
      <Link
        href={`/pet/${params.petId}`}
        className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-2 text-white/70 backdrop-blur-sm active:text-white pt-safe"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </Link>

      <span className="mb-4 text-6xl animate-pulse-soft">✨</span>
      <p className="text-lg font-semibold text-white">홀로그램 플레이어</p>
      <p className="mt-2 text-sm text-white/40">
        (Phase 5에서 구현됩니다)
      </p>
      <p className="mt-1 text-xs text-white/20">Pet ID: {params.petId}</p>
    </div>
  );
}
