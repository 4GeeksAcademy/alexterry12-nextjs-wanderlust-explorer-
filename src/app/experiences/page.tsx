import { Suspense } from "react";
import CardSkeleton from "@/components/CardSkeleton";
import ExperienceExplorer from "@/components/ExperienceExplorer";
import { experiencesWithMedia } from "@/lib/experience-media";

export default function ExperiencesPage() {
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
            Browse all {experiencesWithMedia.length} experiences. Search by title and stack the
            category and destination filters — your selection lives in the URL, so any view is
            shareable.
          </p>
        </div>

        <Suspense fallback={<ExplorerFallback />}>
          <ExperienceExplorer />
        </Suspense>
      </div>
    </main>
  );
}

function ExplorerFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
