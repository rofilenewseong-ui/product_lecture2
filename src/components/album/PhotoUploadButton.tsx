"use client";

import { useRef, useState } from "react";
import { addPetPhoto } from "@/actions/pet";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export default function PhotoUploadButton({ petId }: { petId: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE) {
      alert("파일 크기는 5MB 이하여야 합니다.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 업로드할 수 있습니다.");
      return;
    }

    setUploading(true);
    try {
      const base64 = await fileToBase64(file);
      const formData = new FormData();
      formData.set("petId", petId);
      formData.set("photoData", base64);

      const result = await addPetPhoto(formData);
      if (result.error) {
        alert(result.error);
      }
    } catch {
      alert("업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="flex aspect-square w-full items-center justify-center rounded-xl border border-dashed border-white/20 bg-surface transition-colors hover:bg-surface-light disabled:opacity-50"
      >
        {uploading ? (
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-primary" />
        ) : (
          <svg
            className="h-6 w-6 text-white/40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        )}
      </button>
    </>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
