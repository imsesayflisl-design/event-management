"use client"

import { useState, useCallback, useRef } from "react"

// Simple toast utility using context-like approach
let toastCallbacks: Array<(toast: {
  title: string
  description?: string
  variant?: "default" | "destructive" | "success"
}) => void> = []

export function registerToastCallback(callback: (toast: {
  title: string
  description?: string
  variant?: "default" | "destructive" | "success"
}) => void) {
  toastCallbacks.push(callback)
  return () => {
    toastCallbacks = toastCallbacks.filter(cb => cb !== callback)
  }
}

export function showToast(toast: {
  title: string
  description?: string
  variant?: "default" | "destructive" | "success"
}) {
  toastCallbacks.forEach(callback => callback(toast))
}

// Hook to use toast functionality
export function useToast() {
  const [, setState] = useState<{}>({})
  
  const showToast = useCallback((toast: {
    title: string
    description?: string
    variant?: "default" | "destructive" | "success"
  }) => {
    setState({}) // Trigger re-render
    // Actual toast showing happens via the global callbacks
    // This is a simplified approach - in a real app we'd use proper state management
  }, [])
  
  return { showToast }
}