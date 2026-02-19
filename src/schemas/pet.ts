import { z } from "zod";

export const addPhotoSchema = z.object({
  petId: z.string().min(1),
  photoData: z.string().min(1), // base64 encoded image
  caption: z.string().max(200).optional(),
});

export type AddPhotoInput = z.infer<typeof addPhotoSchema>;
