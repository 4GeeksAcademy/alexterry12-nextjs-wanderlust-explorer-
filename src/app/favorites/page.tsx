import FavoritesGallery from "@/components/FavoritesGallery";
import { experiencesWithMedia } from "@/lib/experience-media";

export default function FavoritesPage() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] px-6 py-10 text-black sm:px-10 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/45">
            Your collection
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Favorites
          </h1>
          <p className="text-lg leading-8 text-black/65">
            Everything you&apos;ve saved, gathered in one place. Toggle the heart again to remove an
            experience.
          </p>
        </div>

        <FavoritesGallery experiences={experiencesWithMedia} />
      </div>
    </main>
  );
}
