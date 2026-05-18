"use client"

import { prisma } from "@/lib/prisma"
import { EventForm } from "@/components/EventForm"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useUser } from "@clerk/nextjs"

export default function EditEventPage({
  params,
}: {
  params: { id: string }
}) {
  const [event, setEvent] = useState(null)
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
      setError("Please sign in to edit events.")
      return
    }
    
    loadEvent()
  }, [isLoaded, clerkUser, params.id])
  
  const loadEvent = async () => {
    if (!clerkUser) return
    
    setIsLoading(true)
    setError(null)
    try {
      const eventData = await prisma.event.findUnique({
        where: { id: params.id },
      })
      
      if (!eventData) {
        setError("Event not found")
        return
      }
      
      // Check if the current user is the author of the event
      if (eventData.authorId !== clerkUser.id) {
        setError("You don't have permission to edit this event.")
        return
      }
      
      setEvent(eventData)
    } catch (err) {
      setError("Failed to load event. Please try again later.")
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
  
  if (!event) {
    return (
      <div className="min-h-[100vh] flex flex-col items-center justify-center px-4 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
          Event Not Found
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
          The event you're trying to edit doesn't exist or has been deleted.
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
  
  if (!userId) {
    return (
      <div className="flex h-[100vh] items-center justify-center">
        <p className="text-center text-zinc-500">
          Please sign in to edit events.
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
          The event you're trying to edit doesn't exist or has been deleted.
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
  if (event.authorId !== userId) {
    return (
      <div className="min-h-[100vh] flex flex-col items-center justify-center px-4 py-12">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
          Unauthorized
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-6">
          You don't have permission to edit this event.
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

  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const handleDelete = async () => {
    setIsDeleting(true)
    setDeleteError(null)
    
    try {
      // Call the delete API route
      const response = await fetch(`/api/events/${event.id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      })
      
      if (!response.ok) {
        throw new Error("Failed to delete event")
      }
      
      // Redirect to events list on success
      window.location.href = "/events"
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "An error occurred")
      setIsDeleting(false)
    }
  }

  return (
    <div className="min-h-[100vh] bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          <h1 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-white">
            Edit Event
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Update the details for "{event.title}"
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg">
          <EventForm event={{ 
            id: event.id,
            title: event.title,
            notes: event.notes,
            date: event.date
          }} />
        </div>

        {/* Delete Confirmation Modal */}
        {isDeleting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="relative bg-white dark:bg-zinc-900 rounded-2xl w-full max-w-md p-6 shadow-xl">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
                Delete Event
              </h2>
              <p className="text-zinc-700 dark:text-zinc-300 mb-6">
                Are you sure you want to delete "{event.title}"? This action cannot be undone.
              </p>
              
              {deleteError && (
                <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-400 mb-4">
                  {deleteError}
                </div>
              )}
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsDeleting(false)}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="rounded-xl px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50 transition-all duration-200"
                >
                  {isDeleting ? "Deleting..." : "Delete Event"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}