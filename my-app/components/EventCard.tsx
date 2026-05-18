"use client"

import Link from "next/link"
import { useState } from "react"

type Event = {
  id: string
  title: string
  notes: string | null
  date: Date
  createdAt: Date
}

export function EventCard({ event }: { event: Event }) {
  const eventDate = new Date(event.date)
  const isPast = eventDate < new Date()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/events/${event.id}`}
      className="group block rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Skeleton loader effect when hovering */}
      {isHovered && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 via-transparent to-indigo-500 opacity-20 pointer-events-none" />
      )}
      
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
            {event.title}
          </h3>
          {event.notes && (
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
              {event.notes}
            </p>
          )}
        </div>
        <span
          className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-200 ${
            isPast
              ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
          }`}
        >
          {isPast ? "Past" : "Upcoming"}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>
          {eventDate.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
    </Link>
  )
}

// Skeleton loader component for events
export function EventCardSkeleton() {
  return (
    <div className="block rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg animate-pulse">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded-lg w-3/4" />
          <div className="mt-2 h-3 bg-zinc-200 dark:bg-zinc-700 rounded-lg w-1/2" />
        </div>
        <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 w-16">
          Upcoming
        </span>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded-lg w-24" />
      </div>
    </div>
  )
}