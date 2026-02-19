import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { deletePetPhoto } from "@/lib/upload";

export async function GET(
  _req: Request,
  { params }: { params: { petId: string } }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pet = await prisma.pet.findUnique({
    where: { id: params.petId },
  });

  if (!pet || pet.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(pet);
}

export async function DELETE(
  _req: Request,
  { params }: { params: { petId: string } }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pet = await prisma.pet.findUnique({
    where: { id: params.petId },
  });

  if (!pet || pet.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (pet.photoUrl) {
    await deletePetPhoto(pet.photoUrl);
  }

  await prisma.pet.delete({
    where: { id: params.petId },
  });

  return NextResponse.json({ success: true });
}
