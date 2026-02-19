import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import TopHeader from "@/components/layout/TopHeader";
import PetCard from "@/components/pet/PetCard";

export default async function HomePage() {
  const session = await auth();
  const pets = await prisma.pet.findMany({
    where: { userId: session!.user!.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <TopHeader title="홀로그램 펫" />
      <main className="animate-fade-in p-4">
        {pets.length > 0 ? (
          <>
            <div className="space-y-3">
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
            <Link
              href="/pet/register"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 py-3 text-sm text-white/50 transition-colors hover:border-primary/50 hover:text-white/70"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              반려동물 등록하기
            </Link>
          </>
        ) : (
          <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-white/20 p-10 text-center">
            <span className="text-4xl">🐾</span>
            <p className="text-sm text-white/40">
              아직 등록된 반려동물이 없어요
            </p>
            <Link
              href="/pet/register"
              className="mt-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              반려동물 등록하기
            </Link>
          </div>
        )}
      </main>
    </>
  );
}
