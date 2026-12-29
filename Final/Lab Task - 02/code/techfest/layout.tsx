import Link from "next/link";

const navLinks = [
  { href: "/techfest", label: "Home" },
  { href: "/techfest/events", label: "Events" },
  { href: "/techfest/register", label: "Register" },
];

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 text-zinc-900">
      <nav className="sticky top-0 z-10 flex items-center justify-between bg-zinc-900 px-4 py-4 text-white sm:px-6">
        <Link
          href="/techfest"
          className="font-serif text-lg font-black leading-tight sm:text-2xl"
        >
          AIUB Tech Fest <span className="text-yellow-300">2026</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm font-bold sm:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block rounded-md border-2 border-transparent px-2.5 py-1.5 transition-colors hover:border-yellow-300 hover:text-yellow-300 sm:px-3"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Info strip under the navbar */}
      <p className="border-b-2 border-zinc-900 bg-yellow-300 px-4 py-1.5 text-center text-xs font-bold sm:text-sm">
        Jan 10 to 13, 2026 · AIUB Campus, Dhaka · Seats are limited
      </p>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-10">
        {children}
      </main>

      <footer className="border-t-2 border-zinc-900 px-4 py-4 text-center text-xs font-medium text-zinc-600">
        © 2026 AIUB Faculty of Science &amp; Technology
      </footer>
    </div>
  );
}
