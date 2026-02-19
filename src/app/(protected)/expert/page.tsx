import TopHeader from "@/components/layout/TopHeader";

export default function ExpertListPage() {
  return (
    <>
      <TopHeader title="전문가 AI" showBack />
      <main className="animate-fade-in p-4">
        <p className="text-white/60">
          반려동물 전문가 AI 목록입니다.
        </p>
        <div className="mt-6 text-sm text-white/30">
          (전문가 AI는 Phase 6에서 구현됩니다)
        </div>
      </main>
    </>
  );
}
