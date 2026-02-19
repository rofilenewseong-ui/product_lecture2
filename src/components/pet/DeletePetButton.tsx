"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeletePetButton({ petId }: { petId: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      const res = await fetch(`/api/pets/${petId}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/home");
      }
    } catch {
      setDeleting(false);
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex gap-3">
        <button
          onClick={() => setConfirming(false)}
          disabled={deleting}
          className="flex-1 rounded-xl border border-white/10 py-3 text-sm text-white/60 transition-colors hover:bg-surface-light"
        >
          취소
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex-1 rounded-xl bg-red-500/20 py-3 text-sm text-red-400 transition-opacity disabled:opacity-50"
        >
          {deleting ? "삭제 중..." : "정말 삭제"}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="w-full rounded-xl border border-red-500/20 py-3 text-sm text-red-400/70 transition-colors hover:bg-red-500/10"
    >
      반려동물 삭제
    </button>
  );
}
