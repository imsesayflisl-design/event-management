import { prisma } from "@/lib/prisma"
import { EventCard } from "@/components/EventCard"
import Link from "next/link"
import { auth } from "@clerk/nextjs/server"

export const dynamic = "force-dynamic"

export default async function EventDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const { userId } = await auth()
   
  if (!userId) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <p className="text-center text-zinc-500">
          Please sign in to view events.
        </p>
      </div>
    )
  }

  const event = await prisma.event.findUnique({
    where: { id: params.id },
  })

  if (!event) {
    return (
      <div className="min-h-[100vh] flex flex-col items-center justify-center px-4 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
          Event Not Found
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
          The event you're looking for doesn't exist or has been deleted.
        </p>
        <Link
          href="/events"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Events
        </Link>
      </div>
    )
  }

  // Check if the current user is the author of the event
  const isAuthor = event.authorId === userId

  return (
    <div className="min-h-[100vh] bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Events
          </Link>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {event.title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                  <span>
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                    </svg>
                    {new Date(event.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  {event.notes && (
                    <>
                      <span className="w-px h-4 bg-zinc-200 dark:bg-zinc-700 mx-2" />
                      <span>
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9v2a2 2 0 002 2h2" />
                        </svg>
                        {new Date(event.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {event.notes && (
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">
                    Notes
                  </h2>
                  <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {event.notes}
                  </p>
                </div>
              )}

              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                Created at{" "}
                <span className="font-medium">
                  {new Date(event.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>{" "}
                at{" "}
                <span className="font-medium">
                  {new Date(event.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </div>

          {isAuthor && (
            <div className="border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center justify-end px-6 py-4 space-x-3">
                <Link
                  href={`/events/${event.id}/edit`}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all duration-200"
                >
                  Edit Event
                </Link>
                <button
                  onClick={() => {
                    // We'll implement the delete modal in a separate component
                    // For now, we'll just show an alert as a placeholder
                    if (window.confirm("Are you sure you want to delete this event?")) {
                      // In a real app, we would call the delete function here
                      alert("Delete functionality would be implemented here with proper API call")
                    }
                  }}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50 transition-all duration-200"
                >
                  Delete Event
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}