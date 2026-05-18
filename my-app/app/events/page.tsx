"use client"

import { prisma } from "@/lib/prisma"
import { EventCard, EventCardSkeleton } from "@/components/EventCard"
import { EmptyState } from "@/components/EmptyState"
import Link from "next/link"
import { useUser } from "@clerk/nextjs"
import { useState, useEffect } from "react"

export default function EventsPage() {
  const [events, setEvents] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user: clerkUser, isLoaded } = useUser()
  
  useEffect(() => {
    if (!isLoaded) {
      setIsLoading(true)
      return
    }
    
    if (!clerkUser) {
      setIsLoading(false)
      setEvents([])
      return
    }
    
    // Load events for the signed-in user
    loadUserEvents()
  }, [isLoaded, clerkUser])
  
  const loadUserEvents = async () => {
    if (!clerkUser) return
    
    setIsLoading(true)
    setError(null)
    try {
      const userEvents = await prisma.event.findMany({
        where: { authorId: clerkUser.id },
        orderBy: { date: "asc" },
      })
      setEvents(userEvents)
    } catch (err) {
      setError("Failed to load events. Please try again later.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }
  
  // Handle UI states
  if (isLoading) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-6 py-4 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      </div>
    )
  }
  
  if (!clerkUser) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <p className="text-center text-zinc-500">
          Please sign in to view events.
        </p>
      </div>
    )
  }
  
  // Calculate upcoming and past events
  const now = new Date()
  const upcomingEvents = events.filter((e) => new Date(e.date) >= now)
  const pastEvents = events.filter((e) => new Date(e.date) < now)
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Events
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {events.length} event{events.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link
          href="/events/new"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Event
        </Link>
      </div>

      {events.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-10">
          {upcomingEvents.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Upcoming Events
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          )}

          {pastEvents.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-zinc-400" />
                Past Events
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
    
    if (!clerkUser) {
      setIsLoading(false)
      setEvents([])
      return
    }
    
    // Load events for the signed-in user
    loadUserEvents()
  }, [isLoaded, clerkUser])
  
  const loadUserEvents = async () => {
    if (!clerkUser) return
    
    setIsLoading(true)
    setError(null)
    try {
      const userEvents = await prisma.event.findMany({
        where: { authorId: clerkUser.id },
        orderBy: { date: "asc" },
      })
      setEvents(userEvents)
    } catch (err) {
      setError("Failed to load events. Please try again later.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }
  
  if (!userId) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <p className="text-center text-zinc-500">
          Please sign in to view events.
        </p>
      </div>
    )
  }

  try {
    setIsLoading(true)
    const events = await prisma.event.findMany({
      where: { authorId: userId },
      orderBy: { date: "asc" },
    })
    setIsLoading(false)
    
    const now = new Date()
    const upcomingEvents = events.filter((e) => new Date(e.date) >= now)
    const pastEvents = events.filter((e) => new Date(e.date) < now)

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Events
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {events.length} event{events.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <Link
            href="/events/new"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Event
          </Link>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-400 mb-6">
            {error}
          </div>
        )}

        {events.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-10">
            {upcomingEvents.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Upcoming Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </section>
            )}

            {pastEvents.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-zinc-400" />
                  Past Events
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pastEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    )
  } catch (err) {
    setIsLoading(false)
    setError("Failed to load events. Please try again later.")
    
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Events
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              0 events total
            </p>
          </div>
          <Link
            href="/events/new"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Event
          </Link>
        </div>
        
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-400 mb-6">
          {error}
        </div>
        
        <EmptyState />
      </div>
    )
  }
}