import Link from "next/link";
import { SPECIES_OPTIONS } from "@/types";
import type { Pet } from "@prisma/client";

function formatDate(date: Date | null): string | null {
  if (!date) return null;
  return new Date(date).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function PetCard({ pet }: { pet: Pet }) {
  const speciesInfo = SPECIES_OPTIONS.find((s) => s.value === pet.species);

  return (
    <Link
      href={`/pet/${pet.id}`}
      className="flex items-center gap-4 rounded-2xl bg-surface p-4 transition-colors active:bg-surface-light"
    >
      {/* Photo */}
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-surface-light">
        {pet.photoUrl ? (
          <img
            src={pet.photoUrl}
            alt={pet.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl">
            {speciesInfo?.emoji || "🐾"}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-base font-semibold text-white">{pet.name}</h3>
          <span className="text-sm">{speciesInfo?.emoji}</span>
        </div>
        {pet.birthday && (
          <p className="mt-0.5 text-xs text-white/40">
            🎂 {formatDate(pet.birthday)}
          </p>
        )}
        {pet.passedAt && (
          <p className="mt-0.5 text-xs text-white/40">
            🌈 {formatDate(pet.passedAt)}
          </p>
        )}
      </div>

      {/* Arrow */}
      <svg className="h-5 w-5 shrink-0 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
      </svg>
    </Link>
  );
}
