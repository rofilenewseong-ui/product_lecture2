"use client";

import { useState } from "react";
import { deletePetPhoto } from "@/actions/pet";

interface Photo {
  id: string;
  photoData: string;
  caption: string | null;
  createdAt: Date;
}

interface PhotoViewerProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export default function PhotoViewer({ photos, initialIndex, onClose }: PhotoViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const photo = photos[index];
  if (!photo) return null;

  function goPrev() {
    setIndex((i) => (i > 0 ? i - 1 : photos.length - 1));
    setConfirmDelete(false);
  }

  function goNext() {
    setIndex((i) => (i < photos.length - 1 ? i + 1 : 0));
    setConfirmDelete(false);
  }

  async function handleDelete() {
    setDeleting(true);
    const result = await deletePetPhoto(photo.id);
    if (result.error) {
      alert(result.error);
      setDeleting(false);
      setConfirmDelete(false);
      return;
    }
    // If this was the last photo, close the viewer
    if (photos.length <= 1) {
      onClose();
      return;
    }
    // Move to previous photo if we're at the end
    if (index >= photos.length - 1) {
      setIndex(index - 1);
    }
    setDeleting(false);
    setConfirmDelete(false);
    onClose(); // Close and let revalidation refresh the list
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pb-2 pt-safe">
        <button onClick={onClose} className="p-2 text-white/70 hover:text-white">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
        <span className="text-sm text-white/50">
          {index + 1} / {photos.length}
        </span>
        {!confirmDelete ? (
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-2 text-red-400/70 hover:text-red-400"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
          </button>
        ) : (
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs text-red-400 disabled:opacity-50"
          >
            {deleting ? "삭제 중..." : "삭제 확인"}
          </button>
        )}
      </div>

      {/* Image */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden">
        <img
          src={photo.photoData}
          alt={photo.caption || "펫 사진"}
          className="max-h-full max-w-full object-contain"
        />

        {/* Navigation arrows */}
        {photos.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white/70 backdrop-blur-sm hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={goNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white/70 backdrop-blur-sm hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Caption */}
      {photo.caption && (
        <div className="px-4 pb-safe pt-2">
          <p className="text-center text-sm text-white/70">{photo.caption}</p>
        </div>
      )}
    </div>
  );
}
