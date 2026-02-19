import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { SPECIES_OPTIONS } from "@/types";
import TopHeader from "@/components/layout/TopHeader";
import DeletePetButton from "@/components/pet/DeletePetButton";
import PhotoAlbum from "@/components/album/PhotoAlbum";

function formatDate(date: Date | null): string | null {
  if (!date) return null;
  return new Date(date).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PetProfilePage({
  params,
}: {
  params: { petId: string };
}) {
  const session = await auth();
  const pet = await prisma.pet.findUnique({
    where: { id: params.petId },
    include: { photos: { orderBy: { createdAt: "desc" } } },
  });

  if (!pet || pet.userId !== session!.user!.id) {
    notFound();
  }

  const speciesInfo = SPECIES_OPTIONS.find((s) => s.value === pet.species);

  const infoCards: { label: string; emoji: string; value: string }[] = [];
  if (pet.birthday) infoCards.push({ label: "생일", emoji: "🎂", value: formatDate(pet.birthday)! });
  if (pet.adoptedAt) infoCards.push({ label: "입양일", emoji: "🏠", value: formatDate(pet.adoptedAt)! });
  if (pet.passedAt) infoCards.push({ label: "무지개다리", emoji: "🌈", value: formatDate(pet.passedAt)! });

  return (
    <>
      <TopHeader title="프로필" showBack />
      <main className="animate-fade-in p-4">
        {/* Photo + Name */}
        <div className="flex flex-col items-center gap-3 pb-6">
          <div className="h-28 w-28 overflow-hidden rounded-full bg-surface-light">
            {pet.photoUrl ? (
              <img
                src={pet.photoUrl}
                alt={pet.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-4xl">
                {speciesInfo?.emoji || "🐾"}
              </div>
            )}
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold text-white">{pet.name}</h2>
            <p className="mt-0.5 text-sm text-white/50">
              {speciesInfo?.emoji} {speciesInfo?.label}
            </p>
          </div>
        </div>

        {/* Info cards */}
        {infoCards.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {infoCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl bg-surface p-4"
              >
                <p className="text-xs text-white/40">{card.emoji} {card.label}</p>
                <p className="mt-1 text-sm font-medium text-white">{card.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Personality */}
        {pet.personality && (
          <div className="mt-3 rounded-xl bg-surface p-4">
            <p className="text-xs text-white/40">💭 성격 / 특징</p>
            <p className="mt-1 text-sm leading-relaxed text-white/80">{pet.personality}</p>
          </div>
        )}

        {/* Photo Album */}
        <PhotoAlbum petId={pet.id} photos={pet.photos} />

        {/* Action links */}
        <div className="mt-6 space-y-3">
          <Link
            href={`/hologram/${pet.id}`}
            className="flex w-full items-center justify-between rounded-xl bg-primary/10 px-4 py-3.5 transition-colors hover:bg-primary/20"
          >
            <span className="text-sm font-medium text-primary-light">✨ 홀로그램 보기</span>
            <svg className="h-5 w-5 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
          <Link
            href={`/messenger/${pet.id}`}
            className="flex w-full items-center justify-between rounded-xl bg-primary/10 px-4 py-3.5 transition-colors hover:bg-primary/20"
          >
            <span className="text-sm font-medium text-primary-light">💬 메신저</span>
            <svg className="h-5 w-5 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>

        {/* Delete */}
        <div className="mt-10">
          <DeletePetButton petId={pet.id} />
        </div>
      </main>
    </>
  );
}
