import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const openEvents = events.filter((e) => e.booked < e.seats).length;
  const seatsLeft = events.reduce((sum, e) => sum + (e.seats - e.booked), 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Still open", value: openEvents },
    { label: "Seats left", value: seatsLeft },
  ];

  const featured = events.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl border-2 border-zinc-900 bg-gradient-to-br from-yellow-300 via-orange-400 to-pink-500 p-6 shadow-[6px_6px_0_0_#18181b] sm:p-10">
        <p className="inline-block rounded-md border-2 border-zinc-900 bg-white px-3 py-1 text-sm font-bold">
          Jan 10 to 13 · AIUB Campus
        </p>
        <h1 className="mt-5 max-w-2xl text-balance font-serif text-4xl font-black leading-[1.05] text-zinc-900 md:text-5xl">
          Four days of code, craft and live demos
        </h1>
        <p className="mt-4 max-w-xl text-base font-medium text-zinc-900 md:text-lg">
          Compete in a 24-hour hackathon, learn in a workshop, or watch student
          projects on stage. Seats are limited.
        </p>
        <Link
          href="/techfest/register"
          className="mt-7 inline-block rounded-md border-2 border-zinc-900 bg-zinc-900 px-6 py-3 font-black text-white shadow-[4px_4px_0_0_#ffffff] transition-colors hover:bg-blue-700"
        >
          Register now
        </Link>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between rounded-lg border-2 border-zinc-900 bg-white px-6 py-5 md:block"
          >
            <p className="font-serif text-5xl font-black">{stat.value}</p>
            <p className="text-sm font-bold text-zinc-600 md:mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-black">Opening days</h2>
          <Link
            href="/techfest/events"
            className="shrink-0 text-sm font-bold underline decoration-2 underline-offset-4 hover:text-blue-700"
          >
            All events
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
