import TopHeader from "@/components/layout/TopHeader";

export default function ExpertChatPage({
  params,
}: {
  params: { chatId: string };
}) {
  return (
    <>
      <TopHeader title="전문가 상담" showBack />
      <main className="animate-fade-in p-4">
        <p className="text-white/60">
          전문가 AI 상담 채팅 화면입니다.
        </p>
        <p className="mt-2 text-xs text-white/30">Chat ID: {params.chatId}</p>
        <div className="mt-6 text-sm text-white/30">
          (상담 채팅은 Phase 6에서 구현됩니다)
        </div>
      </main>
    </>
  );
}
