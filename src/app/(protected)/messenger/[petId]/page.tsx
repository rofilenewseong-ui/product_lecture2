import TopHeader from "@/components/layout/TopHeader";

export default function MessengerPage({
  params,
}: {
  params: { petId: string };
}) {
  return (
    <>
      <TopHeader title="펫 메신저" showBack />
      <main className="animate-fade-in p-4">
        <p className="text-white/60">
          반려동물과의 메시지 화면입니다.
        </p>
        <p className="mt-2 text-xs text-white/30">Pet ID: {params.petId}</p>
        <div className="mt-6 text-sm text-white/30">
          (채팅 UI는 Phase 4에서 구현됩니다)
        </div>
      </main>
    </>
  );
}
