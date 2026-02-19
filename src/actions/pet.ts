"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { addPhotoSchema } from "@/schemas/pet";
import { revalidatePath } from "next/cache";

export async function addPetPhoto(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다." };
  }

  const raw = {
    petId: formData.get("petId") as string,
    photoData: formData.get("photoData") as string,
    caption: (formData.get("caption") as string) || undefined,
  };

  const parsed = addPhotoSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: "잘못된 입력입니다." };
  }

  const pet = await prisma.pet.findUnique({
    where: { id: parsed.data.petId },
    select: { userId: true },
  });

  if (!pet || pet.userId !== session.user.id) {
    return { error: "권한이 없습니다." };
  }

  const photo = await prisma.petPhoto.create({
    data: {
      petId: parsed.data.petId,
      photoData: parsed.data.photoData,
      caption: parsed.data.caption,
    },
  });

  revalidatePath(`/pet/${parsed.data.petId}`);
  return { success: true, photoId: photo.id };
}

export async function deletePetPhoto(photoId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "로그인이 필요합니다." };
  }

  const photo = await prisma.petPhoto.findUnique({
    where: { id: photoId },
    include: { pet: { select: { userId: true, id: true } } },
  });

  if (!photo || photo.pet.userId !== session.user.id) {
    return { error: "권한이 없습니다." };
  }

  await prisma.petPhoto.delete({ where: { id: photoId } });

  revalidatePath(`/pet/${photo.pet.id}`);
  return { success: true };
}
