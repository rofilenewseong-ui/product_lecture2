import Link from "next/link";
import MobileContainer from "@/components/layout/MobileContainer";

export default function LandingPage() {
  return (
    <MobileContainer>
      <div className="flex min-h-dvh flex-col items-center justify-center px-8 text-center">
        <div className="mb-8 animate-pulse-soft text-6xl">🐾</div>
        <h1 className="mb-3 text-3xl font-bold text-white">홀로그램 펫</h1>
        <p className="mb-12 text-base text-white/60">
          사랑하는 반려동물과
          <br />
          다시 만나는 따뜻한 경험
        </p>
        <Link
          href="/login"
          className="w-full rounded-2xl bg-primary px-8 py-4 text-center text-lg font-semibold text-white transition-transform active:scale-95"
        >
          시작하기
        </Link>
      </div>
    </MobileContainer>
  );
}
