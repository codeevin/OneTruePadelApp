import Link from "next/link";

const features = [
  {
    title: "Book Courts",
    description: "Find and reserve padel courts at clubs near you.",
    icon: "🏟️",
    href: "/bookings",
  },
  {
    title: "Find Matches",
    description: "Join open matches or create your own and find players.",
    icon: "🎾",
    href: "/matches",
  },
  {
    title: "Rankings",
    description: "Track your casual ELO and pro federation ranking.",
    icon: "📊",
    href: "/rankings",
  },
  {
    title: "Tournaments",
    description: "Sign up for tournaments and compete.",
    icon: "🏆",
    href: "/tournaments",
  },
  {
    title: "Clubs",
    description: "Discover clubs, save favorites, and check court availability.",
    icon: "📍",
    href: "/clubs",
  },
  {
    title: "Chat & Friends",
    description: "Connect with other players and organize games.",
    icon: "💬",
    href: "/chat",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-500">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-white">PadelApp</h1>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-white/30 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-white/90"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-5xl font-extrabold leading-tight text-white sm:text-6xl">
          Your Padel Life,
          <br />
          <span className="text-emerald-300">All in One Place</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
          Book courts, find matches, climb the rankings, join tournaments, and
          connect with the padel community. Whether you play for fun or compete
          at the highest level.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/register"
            className="rounded-xl bg-white px-8 py-3 text-lg font-semibold text-blue-700 shadow-lg transition hover:bg-white/90"
          >
            Start Playing
          </Link>
          <Link
            href="/clubs"
            className="rounded-xl border-2 border-white/40 px-8 py-3 text-lg font-semibold text-white transition hover:bg-white/10"
          >
            Browse Clubs
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group rounded-2xl bg-white/10 p-6 backdrop-blur-sm transition hover:bg-white/20"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-blue-100">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Club owners CTA */}
      <section className="border-t border-white/20 bg-white/5 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h3 className="text-3xl font-bold text-white">Own a Padel Club?</h3>
          <p className="mt-4 text-lg text-blue-100">
            Manage your courts, bookings, memberships, and tournaments — all
            from one dashboard.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-emerald-500 px-8 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-emerald-400"
          >
            Register Your Club
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-blue-200">
        <p>PadelApp &mdash; The One True Padel Companion</p>
      </footer>
    </div>
  );
}
