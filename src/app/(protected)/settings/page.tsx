"use client";

import { signOut } from "next-auth/react";
import TopHeader from "@/components/layout/TopHeader";

export default function SettingsPage() {
  return (
    <>
      <TopHeader title="설정" />
      <main className="animate-fade-in p-4">
        <div className="space-y-3">
          <div className="rounded-2xl bg-surface p-4">
            <p className="text-sm text-white/50">계정</p>
            <p className="mt-1 text-white">로그인 정보가 여기에 표시됩니다</p>
          </div>
          <div className="rounded-2xl bg-surface p-4">
            <p className="text-sm text-white/50">구독</p>
            <p className="mt-1 text-white">Free</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full rounded-2xl bg-red-500/20 p-4 text-center text-red-400 transition-colors active:bg-red-500/30"
          >
            로그아웃
          </button>
        </div>
      </main>
    </>
  );
}
