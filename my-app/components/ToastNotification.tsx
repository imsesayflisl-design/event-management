"use client"

import { useEffect, useState } from "react"

export function ToastNotification() {
  const [toasts, setToasts] = useState<Array<{
    id: string
    title: string
    description?: string
    variant?: "default" | "destructive" | "success"
  }>>([])

  // Add a toast notification
  const addToast = (title: string, description?: string, variant: "default" | "destructive" | "success" = "default") => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts(prev => [
      ...prev,
      {
        id,
        title,
        description,
        variant
      }
    ])
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 5000)
  }

  // Remove a toast notification
  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col-reverse space-y-3 sm:max-w-xs">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`flex w-full items-start rounded-xl border shadow-lg p-4 ${
            toast.variant === "success" 
              ? "border-green-500 bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-300"
              : toast.variant === "destructive"
                ? "border-red-500 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300"
                : "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300"
          }`}
        >
          <div className="flex-shrink-0 flex h-3 w-3 flex-shrink-0">
            {toast.variant === "success" && (
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
            {toast.variant === "destructive" && (
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
            )}
            {toast.variant === "default" && (
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3.857-3.858a1 1 0 00-.142-1.415z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div className="ml-3 space-y-1">
            <p className="text-sm font-medium">{toast.title}</p>
            {toast.description && (
              <p className="text-sm text-opacity-75">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            className="ml-auto -mx-1.5 -my-1.5 rounded-l-lg p-1.5 hover:bg-opacity-75"
            onClick={() => removeToast(toast.id)}
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}