import Image from "next/image";
import { notFound } from "next/navigation";
import AutoVideo from "@/components/AutoVideo";
import DocumentTitle from "@/components/DocumentTitle";
import FavoriteButton from "@/components/FavoriteButton";
import { getExperienceById } from "@/lib/experience-media";

type ExperienceDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ExperienceDetailPage({ params }: ExperienceDetailPageProps) {
  const { id } = await params;
  const experienceId = Number(id);
  const experience = getExperienceById(experienceId);

  if (!experience) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f7f2ea] pb-16 text-black">
      <DocumentTitle title={experience.title} />
      <div className="relative h-[48vh] min-h-[360px] w-full overflow-hidden">
        {experience.videoUrl ? (
          <AutoVideo
            src={experience.videoUrl}
            poster={experience.imageUrl}
            className="h-full w-full object-cover"
            eager
          />
        ) : (
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
        <FavoriteButton
          experienceId={experience.id}
          title={experience.title}
          className="absolute right-6 top-6 z-10 bg-black/40 sm:right-10 lg:right-12"
          neutralColorClass="text-white"
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-10 text-white sm:px-10 lg:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/70">
            {experience.category}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {experience.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
            {experience.destination}
          </p>
        </div>
      </div>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pt-10 sm:px-10 lg:grid-cols-[1.6fr_0.8fr] lg:px-12">
        <div className="space-y-6">
          <p className="text-lg leading-8 text-black/72">{experience.description}</p>
          <p className="text-base leading-7 text-black/62">
            Each itinerary includes local hosts, thoughtfully paced timing, and enough unstructured space to make the experience feel personal instead of packaged.
          </p>
        </div>
        <aside className="rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          <dl className="space-y-5">
            <div>
              <dt className="text-sm font-medium uppercase tracking-[0.22em] text-black/45">
                Starting at
              </dt>
              <dd className="mt-2 text-3xl font-semibold">${experience.price}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium uppercase tracking-[0.22em] text-black/45">
                Traveler rating
              </dt>
              <dd className="mt-2 text-lg font-medium">{experience.rating.toFixed(1)} / 5.0</dd>
            </div>
            <div>
              <dt className="text-sm font-medium uppercase tracking-[0.22em] text-black/45">
                Destination
              </dt>
              <dd className="mt-2 text-lg font-medium">{experience.destination}</dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  );
}
