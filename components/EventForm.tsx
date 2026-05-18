"use client"

import { useActionState } from "react"
import { createEvent, updateEvent } from "@/app/actions"
import { useState } from "react"

type EventData = {
  id: string
  title: string
  notes: string | null
  date: Date
}

export function EventForm({ event }: { event?: EventData }) {
  const isEdit = !!event
  const [formState, setFormState] = useState({
    title: event?.title ?? "",
    date: event ? new Date(event.date).toISOString().split("T")[0] : "",
    notes: event?.notes ?? "",
    titleError: "",
    dateError: "",
    notesError: "",
    isSubmitting: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<boolean | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState(prev => ({
      ...prev,
      [name]: value,
      [name + "Error"]: "", // Clear error when user types
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Client-side validation
    const errors: Record<string, string> = {}
    if (!formState.title.trim()) {
      errors.titleError = "Title is required"
    }
    if (!formState.date) {
      errors.dateError = "Date is required"
    } else {
      const selectedDate = new Date(formState.date)
      if (isNaN(selectedDate.getTime())) {
        errors.dateError = "Invalid date"
      }
    }
    
    if (formState.notes.length > 500) {
      errors.notesError = "Notes must be less than 500 characters"
    }
    
    if (Object.keys(errors).length > 0) {
      setFormState(prev => ({ ...prev, ...errors }))
      return
    }
    
    setIsSubmitting(true)
    setSubmitError(null)
    setSubmitSuccess(null)
    
    try {
      const formData = new FormData()
      formData.append("title", formState.title)
      formData.append("date", formState.date)
      formData.append("notes", formState.notes || "")
      
      if (isEdit && event) {
        // Update event
        const response = await fetch(`/api/events/${event.id}`, {
          method: "PUT",
          body: formData,
          credentials: "include", // Important for cookies/session auth
        })
        
        if (!response.ok) {
          throw new Error("Failed to update event")
        }
        
        const result = await response.json()
        setSubmitSuccess(true)
        // Redirect after a short delay to show success state
        setTimeout(() => {
          window.location.href = `/events/${event.id}`
        }, 1500)
      } else {
        // Create event
        const response = await fetch("/api/events", {
          method: "POST",
          body: formData,
          credentials: "include", // Important for cookies/session auth
        })
        
        if (!response.ok) {
          throw new Error("Failed to create event")
        }
        
        const result = await response.json()
        setSubmitSuccess(true)
        // Redirect after a short delay to show success state
        setTimeout(() => {
          window.location.href = `/events/${result.event.id}`
        }, 1500)
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "An error occurred")
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Success Message */}
      {submitSuccess && (
        <div className="rounded-xl border border-green-200 bg-green-50 dark:bg-green-950/50 dark:border-green-900 px-4 py-3 text-sm text-green-700 dark:text-green-400">
          Event saved successfully! Redirecting...
        </div>
      )}
      
      {/* Error Message */}
      {submitError && (
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-400">
          {submitError}
        </div>
      )}
      
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
        >
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          required
          value={formState.title}
          onChange={handleChange}
          placeholder="Enter event title"
          className={`block w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
            formState.titleError ? "border-red-500 dark:border-red-400" : ""
          }`}
        />
        {formState.titleError && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {formState.titleError}
          </p>
        )}
      </div>
      
      <div>
        <label
          htmlFor="date"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
        >
          Event Date
        </label>
        <input
          type="date"
          id="date"
          name="date"
          required
          value={formState.date}
          onChange={handleChange}
          className={`block w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 ${
            formState.dateError ? "border-red-500 dark:border-red-400" : ""
          }`}
        />
        {formState.dateError && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {formState.dateError}
          </p>
        )}
      </div>
      
      <div>
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
        >
          Notes
        </label>
        <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {formState.notes.length}/500
          </span>
        </div>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={formState.notes}
          onChange={handleChange}
          placeholder="Add any notes or description..."
          className={`block w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 resize-none ${
            formState.notesError ? "border-red-500 dark:border-red-400" : ""
          }`}
        />
        {formState.notesError && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {formState.notesError}
          </p>
        )}
      </div>
      
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
            isSubmitting ? "opacity-75" : ""
          }`}
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-2 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              {isEdit ? "Updating..." : "Creating..."}
            </>
          ) : (
            <>
              {isEdit ? "Update Event" : "Create Event"}
            </>
          )}
        </button>
        <a
          href="/events"
          className="rounded-xl px-6 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-all duration-200 cursor-pointer"
        >
          Cancel
        </a>
      </div>
    </form>
  )
}