"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import MobileContainer from "@/components/layout/MobileContainer";

export default function LoginPage() {
  const [email, setEmail] = useState("test@example.com");
  const [loading, setLoading] = useState(false);

  async function handleTestLogin() {
    setLoading(true);
    await signIn("credentials", { email, callbackUrl: "/home" });
    setLoading(false);
  }

  return (
    <MobileContainer>
      <div className="flex min-h-dvh flex-col items-center justify-center px-8 text-center">
        <div className="mb-6 text-5xl">🐾</div>
        <h1 className="mb-2 text-2xl font-bold text-white">로그인</h1>
        <p className="mb-10 text-sm text-white/60">
          Google 계정으로 간편하게 시작하세요
        </p>
        <button
          onClick={() => signIn("google", { callbackUrl: "/home" })}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 text-base font-semibold text-black transition-transform active:scale-95"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google로 계속하기
        </button>

        {/* Dev test login */}
        <div className="mt-8 w-full border-t border-white/10 pt-6">
          <p className="mb-3 text-xs text-white/30">개발용 테스트 로그인</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-3 w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary focus:outline-none"
          />
          <button
            onClick={handleTestLogin}
            disabled={loading}
            className="w-full rounded-2xl bg-primary px-6 py-4 text-base font-semibold text-white transition-transform active:scale-95 disabled:opacity-50"
          >
            {loading ? "로그인 중..." : "테스트 로그인"}
          </button>
        </div>
      </div>
    </MobileContainer>
  );
}
