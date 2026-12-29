"use client";

import { useState } from "react";
import { categories, events } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const visibleEvents =
    selected === "All"
      ? events
      : events.filter((event) => event.category === selected);

  return (
    <div>
      <h1 className="font-serif text-4xl font-black">The full program</h1>
      <p className="mt-2 text-zinc-600">
        Pick a category, then book a seat in any event that still has room.
      </p>

      {/* Filter bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-lg border-2 border-zinc-900 bg-white p-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = category === selected;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                aria-pressed={isActive}
                className={`rounded-full border-2 border-zinc-900 px-4 py-1.5 text-sm font-bold transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white text-zinc-900 hover:bg-yellow-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="text-sm font-semibold text-zinc-600 sm:ml-auto">
          {visibleEvents.length} of {events.length} events
        </p>
      </div>

      {/* Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
