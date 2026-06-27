import ProfileFavoritesCount from "@/components/ProfileFavoritesCount";

const MOCK_USER = {
  name: "Alex Rivera",
  handle: "@alexwanders",
  location: "Lisbon, Portugal",
  memberSince: "2023",
  bio: "Slow traveler chasing good light, long lunches, and places worth the detour.",
  initials: "AR",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] px-6 py-10 text-black sm:px-10 lg:px-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="flex flex-col gap-6 rounded-[28px] border border-black/10 bg-white p-8 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-black text-2xl font-semibold text-white">
            {MOCK_USER.initials}
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">{MOCK_USER.name}</h1>
            <p className="text-black/55">
              {MOCK_USER.handle} · {MOCK_USER.location}
            </p>
            <p className="max-w-md text-black/70">{MOCK_USER.bio}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <ProfileFavoritesCount />
          <div className="flex items-center justify-between gap-4 rounded-[24px] border border-black/10 bg-white p-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-black/45">
                Member since
              </p>
              <p className="mt-2 text-black/60">Exploring the world with us</p>
            </div>
            <span className="text-4xl font-semibold tabular-nums">{MOCK_USER.memberSince}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
