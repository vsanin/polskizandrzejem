import type { TutorId } from "./tutors";

export const lessonPrices: Record<
  TutorId,
  { single: number; packageOfTen: number }
> = {
  andrzej: { single: 75, packageOfTen: 650 },
  maria: { single: 60, packageOfTen: 500 },
  iwona: { single: 75, packageOfTen: 650 },
};
