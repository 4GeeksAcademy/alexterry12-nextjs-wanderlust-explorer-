import { experiences, type Experience } from "@/data/experiences";

export type ExperienceWithMedia = Experience & {
  videoUrl?: string;
};

const featureVideoMap: Partial<Record<Experience["id"], string>> = {
  1: "/videos/hero-maldives.mp4",
  2: "/videos/hero-santorini.mp4",
  3: "/videos/hero-beach.mp4",
  4: "/videos/hero-amalfi.mp4",
  5: "/videos/hero-bali.mp4",
  6: "/videos/hero-maldives.mp4",
  7: "/videos/hero-santorini.mp4",
  8: "/videos/hero-amalfi.mp4",
};

export const experiencesWithMedia: ExperienceWithMedia[] = experiences.map((experience) => ({
  ...experience,
  videoUrl: featureVideoMap[experience.id],
}));

export function getExperienceById(id: number): ExperienceWithMedia | undefined {
  return experiencesWithMedia.find((experience) => experience.id === id);
}
