"use client"

import { prisma } from "@/lib/prisma"
import Link from "next/link"
import { currentUser } from "@clerk/nextjs/server"
import { useUser } from "@clerk/nextjs"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const { user: clerkUser, isLoaded } = useUser()
  const [profileData, setProfileData] = useState({
    id: "",
    email: "",
    name: "",
    image: "",
    createdAt: new Date(),
    updatedAt: new Date()
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  useEffect(() => {
    if (!isLoaded) {
      setLoading(true)
      return
    }
    
    setLoading(false)
    
    if (!clerkUser) {
      // redirectToSignIn() // This is for server components, in client we use router
      // We'll use the router to push to sign-in page
      // But note: we are in a client component, we can use the router from next/navigation
      // However, we don't have access to router here without useRouter.
      // Let's use the useRouter hook.
      // We'll add useRouter and then redirect.
      // Alternatively, we can use the <SignedOut> component, but we are in a custom hook.
      // Since we are already in a useEffect, we can't return a redirect.
      // So we'll do nothing and let the UI show a message or we can use the router from outside.
      // Let's change approach: we'll check isLoaded and clerkUser in the render and conditionally render a redirect or show loading.
      // We'll handle the redirect in the JSX.
      return
    }
    
    // Load profile data from Prisma
    loadProfile()
  }, [isLoaded, clerkUser])
  
  const loadProfile = async () => {
    if (!clerkUser) return
    
    setLoading(true)
    setError(null)
    try {
      const dbUser = await prisma.user.findUnique({
        where: { id: clerkUser.id }
      })
      
      if (dbUser) {
        setProfileData({
          id: dbUser.id,
          email: dbUser.email,
          name: dbUser.name ?? "",
          image: dbUser.image ?? "",
          createdAt: dbUser.createdAt,
          updatedAt: dbUser.updatedAt
        })
      } else {
        // Create user record if it doesn't exist
        const newUser = await prisma.user.create({
          data: {
            id: clerkUser.id,
            email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
            name: clerkUser.firstName ?? clerkUser.lastName ?? clerkUser.emailAddresses[0]?.emailAddress?.split('@')[0] ?? "",
            image: clerkUser.imageUrl ?? ""
          }
        })
        setProfileData({
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          image: newUser.image,
          createdAt: newUser.createdAt,
          updatedAt: newUser.updatedAt
        })
      }
    } catch (err) {
      setError("Failed to load profile data")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }
  
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }
  
  if (!clerkUser) {
    // We are not loaded yet? Actually, if isLoaded is true and clerkUser is null, then user is signed out.
    // We'll show a message and a link to sign in.
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">You are not signed in.</p>
          <a href="/sign-in" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
            Sign in
          </a>
        </div>
      </div>
    )
  }

   // Fetch user data from our database
   useEffect(() => {
     async function loadProfile() {
       try {
         const dbUser = await prisma.user.findUnique({
           where: { id: user.id }
         })
         
         if (dbUser) {
           setProfileData({
             id: dbUser.id,
             email: dbUser.email,
             name: dbUser.name ?? "",
             image: dbUser.image ?? "",
             createdAt: dbUser.createdAt,
             updatedAt: dbUser.updatedAt
           })
         } else {
           // Create user record if it doesn't exist
           const newUser = await prisma.user.create({
             data: {
               id: user.id,
               email: user.emailAddresses[0]?.emailAddress ?? "",
               name: user.firstName ?? user.lastName ?? user.emailAddresses[0]?.emailAddress?.split('@')[0] ?? "",
               image: user.imageUrl ?? ""
             }
           })
           setProfileData({
             id: newUser.id,
             email: newUser.email,
             name: newUser.name,
             image: newUser.image,
             createdAt: newUser.createdAt,
             updatedAt: newUser.updatedAt
           })
         }
       } catch (err) {
         setError("Failed to load profile data")
         console.error(err)
       } finally {
         setLoading(false)
       }
     }
     
     loadProfile()
   }, [user])

   const handleSignOut = async () => {
     // In a real app, you'd use Clerk's signOut method
     // For now, redirect to sign out
     window.location.href = "/sign-out"
   }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/50 dark:border-red-900 px-6 py-4 text-sm text-red-700 dark:text-red-400">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Profile
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Manage your account information
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-lg">
          <div className="space-y-6">
             {/* Profile Header */}
             <div className="text-center">
               {profileData.imageUrl ? (
                 <img
                   src={profileData.imageUrl}
                   alt={`${profileData.firstName} ${profileData.lastName}'s avatar`}
                   className="h-24 w-24 rounded-full mx-auto mb-4 object-cover border-4 border-indigo-200 dark:border-indigo-800"
                 />
               ) : (
                 <div className="h-24 w-24 rounded-full bg-indigo-200 dark:bg-indigo-800 flex items-center justify-center mx-auto mb-4">
                   <svg className="h-12 w-12 text-white dark:text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                   </svg>
                 </div>
               )}
               <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
                 {`${profileData.firstName} ${profileData.lastName}`.trim() || "No name set"}
               </h2>
               <p className="text-sm text-zinc-500 dark:text-zinc-400">
                 {profileData.email}
               </p>
             </div>

            {/* Divider */}
            <div className="border-t border-zinc-200 dark:border-zinc-700"></div>

            {/* Profile Details */}
            <div className="space-y-4">
              <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Account Details
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="w-20 inline-block text-sm text-zinc-500 dark:text-zinc-400">
                    User ID:
                  </span>
                  <span className="text-sm text-zinc-900 dark:text-white truncate max-w-xs">
                    {profileData.id}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-20 inline-block text-sm text-zinc-500 dark:text-zinc-400">
                    Email:
                  </span>
                  <span className="text-sm text-zinc-900 dark:text-white truncate">
                    {profileData.email}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-20 inline-block text-sm text-zinc-500 dark:text-zinc-400">
                    Name:
                  </span>
                  <span className="text-sm text-zinc-900 dark:text-white">
                    {profileData.name || "Not set"}
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-20 inline-block text-sm text-zinc-500 dark:text-zinc-400">
                    Member since:
                  </span>
                  <span className="text-sm text-zinc-900 dark:text-white">
                    {new Date(profileData.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
              <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Account Actions
              </div>
              <div className="space-y-3">
                <button
                  onClick={handleSignOut}
                  className="w-full text-left px-4 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950 transition-colors duration-200"
                >
                  Sign Out
                </button>
                
                {/* In a real app, you'd have more account management options here */}
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  <p>Coming soon:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Update profile information</li>
                    <li>Change password</li>
                    <li>Manage connected accounts</li>
                    <li>Notification preferences</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Need help? <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">Contact support</a>
        </div>
      </div>
    </div>
  )
}