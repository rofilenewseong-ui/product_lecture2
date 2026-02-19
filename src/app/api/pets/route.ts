import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { validateImageFile, savePetPhoto } from "@/lib/upload";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pets = await prisma.pet.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(pets);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();

  const name = formData.get("name") as string | null;
  if (!name?.trim()) {
    return NextResponse.json({ error: "이름을 입력해주세요." }, { status: 400 });
  }

  let photoUrl: string | null = null;
  const photo = formData.get("photo") as File | null;
  if (photo && photo.size > 0) {
    const validationError = validateImageFile(photo);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }
    photoUrl = await savePetPhoto(photo);
  }

  const species = (formData.get("species") as string) || "dog";
  const birthday = formData.get("birthday") as string | null;
  const adoptedAt = formData.get("adoptedAt") as string | null;
  const passedAt = formData.get("passedAt") as string | null;
  const personality = formData.get("personality") as string | null;

  const pet = await prisma.pet.create({
    data: {
      userId: session.user.id,
      name: name.trim(),
      species,
      photoUrl,
      birthday: birthday ? new Date(birthday) : null,
      adoptedAt: adoptedAt ? new Date(adoptedAt) : null,
      passedAt: passedAt ? new Date(passedAt) : null,
      personality: personality?.trim() || null,
    },
  });

  return NextResponse.json(pet, { status: 201 });
}
