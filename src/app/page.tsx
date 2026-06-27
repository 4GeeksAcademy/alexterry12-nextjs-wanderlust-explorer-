import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import HeroVideo from "@/components/HeroVideo";
import Reveal from "@/components/Reveal";
import { experiencesWithMedia } from "@/lib/experience-media";

const heroClips = experiencesWithMedia.slice(0, 5).map((experience) => ({
  src: experience.videoUrl ?? "/videos/hero-maldives.mp4",
  poster: experience.imageUrl,
}));

export default function Home() {
  const featuredExperiences = experiencesWithMedia.slice(0, 6);

  return (
    <main className="bg-[#f7f2ea] text-black">
      <HeroVideo clips={heroClips} />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/45">
                Featured itineraries
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                A sharper way to browse destinations before you commit the flight.
              </h2>
              <p className="text-lg leading-8 text-black/65">
                Start with a handful of trips selected for atmosphere, pace, and detail. Motion previews stay inside the media frame and the rest of the page remains server-rendered.
              </p>
            </div>
            <Link
              href="/experiences"
              className="inline-flex min-h-12 items-center rounded-full border border-black/15 px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              View all experiences
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredExperiences.map((experience, index) => (
            <Reveal key={experience.id} delay={(index % 3) * 0.08}>
              <ExperienceCard experience={experience} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
