"use client";

import { useState, useRef } from "react";
import { clsx } from "clsx";
import { SPECIES_OPTIONS, Species } from "@/types";

export default function PetRegisterForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [species, setSpecies] = useState<Species>("dog");
  const [birthday, setBirthday] = useState("");
  const [adoptedAt, setAdoptedAt] = useState("");
  const [passedAt, setPassedAt] = useState("");
  const [personality, setPersonality] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      setError("JPG, PNG, WebP, GIF 형식만 업로드할 수 있습니다.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("파일 크기는 5MB 이하여야 합니다.");
      return;
    }

    setError("");
    setPhotoFile(file);

    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("이름을 입력해주세요.");
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("species", species);
      if (photoFile) formData.append("photo", photoFile);
      if (birthday) formData.append("birthday", birthday);
      if (adoptedAt) formData.append("adoptedAt", adoptedAt);
      if (passedAt) formData.append("passedAt", passedAt);
      if (personality.trim()) formData.append("personality", personality.trim());

      const res = await fetch("/api/pets", { method: "POST", body: formData });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(data.error || "등록에 실패했습니다.");
        return;
      }

      window.location.href = "/home";
    } catch {
      setError("네트워크 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Photo upload */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="group relative h-28 w-28 overflow-hidden rounded-full border-2 border-dashed border-white/20 transition-colors hover:border-primary/50"
        >
          {photoPreview ? (
            <img
              src={photoPreview}
              alt="미리보기"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-white/30 group-hover:text-white/50">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
              </svg>
              <span className="mt-1 text-[10px]">사진 추가</span>
            </div>
          )}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handlePhotoChange}
          className="hidden"
        />
      </div>

      {/* Name */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/70">
          이름 <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="반려동물 이름"
          maxLength={20}
          className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder:text-white/30 focus:border-primary focus:outline-none"
        />
      </div>

      {/* Species - pill buttons */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/70">종류</label>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {SPECIES_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSpecies(opt.value)}
              className={clsx(
                "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors",
                species === opt.value
                  ? "bg-primary text-white"
                  : "bg-surface-light text-white/60 hover:text-white/80"
              )}
            >
              <span>{opt.emoji}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Birthday & Adopted date */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-white/70">생일</label>
          <input
            type="date"
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white [color-scheme:dark] focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-white/70">입양일</label>
          <input
            type="date"
            value={adoptedAt}
            onChange={(e) => setAdoptedAt(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white [color-scheme:dark] focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Passed date (rainbow bridge) */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/70">
          무지개다리 날짜 🌈
        </label>
        <input
          type="date"
          value={passedAt}
          onChange={(e) => setPassedAt(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white [color-scheme:dark] focus:border-primary focus:outline-none"
        />
      </div>

      {/* Personality */}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-white/70">성격 / 특징</label>
        <textarea
          value={personality}
          onChange={(e) => setPersonality(e.target.value)}
          placeholder="장난꾸러기, 겁이 많은, 산책을 좋아하는..."
          maxLength={500}
          rows={3}
          className="w-full resize-none rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-primary focus:outline-none"
        />
        <p className="mt-1 text-right text-xs text-white/30">{personality.length}/500</p>
      </div>

      {/* Error */}
      {error && (
        <p className="rounded-lg bg-red-500/10 px-4 py-2 text-center text-sm text-red-400">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-primary py-3.5 font-semibold text-white transition-opacity disabled:opacity-50"
      >
        {submitting ? "등록 중..." : "등록하기"}
      </button>
    </form>
  );
}
