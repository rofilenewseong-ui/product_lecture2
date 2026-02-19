import TopHeader from "@/components/layout/TopHeader";

export default function WalletPage() {
  return (
    <>
      <TopHeader title="크레딧" />
      <main className="animate-fade-in p-4">
        <div className="rounded-2xl bg-surface p-6">
          <p className="text-sm text-white/50">보유 크레딧</p>
          <p className="mt-1 text-3xl font-bold text-primary">0</p>
        </div>
        <div className="mt-6">
          <h2 className="mb-3 text-base font-semibold text-white">
            코드 등록
          </h2>
          <p className="text-sm text-white/30">
            (코드 등록은 Phase 3에서 구현됩니다)
          </p>
        </div>
      </main>
    </>
  );
}
