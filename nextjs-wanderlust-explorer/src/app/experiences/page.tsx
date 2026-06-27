import ExperienceCard from "@/components/ExperienceCard";
import { experiencesWithMedia } from "@/lib/experience-media";

export default function ExperiencesPage() {
  const featuredExperiences = experiencesWithMedia.slice(0, 12);

  return (
    <main className="min-h-screen bg-[#f7f2ea] px-6 py-10 text-black sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/45">
            Wanderlust Explorer
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Choose a destination with enough character to carry the whole trip.
          </h1>
          <p className="text-lg leading-8 text-black/65">
            Browse a first cut of experiences spanning coastlines, cities, and mountain escapes. Cards with film previews reveal motion on hover without interrupting the favorites control.
          </p>
        </div>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </section>
      </div>
    </main>
  );
}
