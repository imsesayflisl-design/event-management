import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { clerkClient } from "@clerk/nextjs/server"

// POST: Sync user data from Clerk to Prisma
export async function POST(request: Request) {
  try {
    const { userId } = await request.json()
    
    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      )
    }
    
    // Get user data from Clerk
    const clerkUser = await clerkClient.users.getUser(userId)
    
    // Check if user already exists in our database
    let dbUser = await prisma.user.findUnique({
      where: { id: userId }
    })
    
    if (dbUser) {
      // Update existing user
      dbUser = await prisma.user.update({
        where: { id: userId },
        data: {
          email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
          name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() ||
                clerkUser.emailAddresses[0]?.emailAddress?.split('@')[0] ?? "",
          image: clerkUser.imageUrl ?? "",
        }
      })
    } else {
      // Create new user
      dbUser = await prisma.user.create({
        data: {
          id: userId,
          email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
          name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() ||
                clerkUser.emailAddresses[0]?.emailAddress?.split('@')[0] ?? "",
          image: clerkUser.imageUrl ?? "",
        }
      })
    }
    
    return NextResponse.json({ user: dbUser })
  } catch (error) {
    console.error("Error syncing user data:", error)
    return NextResponse.json(
      { error: "Failed to sync user data" },
      { status: 500 }
    )
  }
}