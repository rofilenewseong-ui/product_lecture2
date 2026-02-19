"use client";

import { useState } from "react";
import PhotoUploadButton from "./PhotoUploadButton";
import PhotoViewer from "./PhotoViewer";

interface Photo {
  id: string;
  photoData: string;
  caption: string | null;
  createdAt: Date;
}

export default function PhotoAlbum({
  petId,
  photos,
}: {
  petId: string;
  photos: Photo[];
}) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  return (
    <div className="mt-6">
      <h3 className="mb-3 text-sm font-medium text-white/60">
        📷 사진 앨범 <span className="text-white/30">({photos.length})</span>
      </h3>

      <div className="grid grid-cols-3 gap-2">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            onClick={() => setViewerIndex(i)}
            className="relative aspect-square overflow-hidden rounded-xl bg-surface"
          >
            <img
              src={photo.photoData}
              alt={photo.caption || "펫 사진"}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          </button>
        ))}
        <PhotoUploadButton petId={petId} />
      </div>

      {viewerIndex !== null && (
        <PhotoViewer
          photos={photos}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
        />
      )}
    </div>
  );
}
