"use client";

import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  return (
    <article className="flex flex-col rounded-xl border-2 border-zinc-900 bg-white p-5 shadow-[4px_4px_0_0_#18181b] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_#18181b]">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-md border-2 border-zinc-900 bg-yellow-300 px-2.5 py-0.5 text-sm font-black">
          {event.date}
        </span>
        <CategoryBadge category={event.category} />
      </div>

      <h3 className="mt-4 font-serif text-2xl font-black leading-tight">
        {event.title}
      </h3>
      <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-zinc-600">
        <MapPin className="h-4 w-4 shrink-0" />
        {event.venue}
      </p>

      <div className="mt-auto pt-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        type="button"
        disabled={isFull}
        onClick={() => router.push(`/techfest/register?event=${event.id}`)}
        className="mt-5 w-full rounded-md border-2 border-zinc-900 bg-blue-600 px-4 py-2.5 text-sm font-black text-white shadow-[3px_3px_0_0_#18181b] transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:border-zinc-400 disabled:bg-gray-300 disabled:text-gray-500 disabled:shadow-none"
      >
        {isFull ? "Sold out" : "Book a seat"}
      </button>
    </article>
  );
}
