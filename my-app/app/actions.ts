"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"
import { prisma } from "@/lib/prisma"

export async function signOut() {
  // Clerk handles sign out automatically
  redirect("/")
}

export async function createEvent(formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  const date = formData.get("date") as string
  const notes = formData.get("notes") as string

  if (!title || !date) {
    return { error: "Title and date are required" }
  }

  await prisma.event.create({
    data: {
      title,
      date: new Date(date),
      notes: notes || null,
      authorId: userId,
    },
  })

  revalidatePath("/events")
  redirect("/events")
}

export async function updateEvent(id: string, formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  const date = formData.get("date") as string
  const notes = formData.get("notes") as string

  if (!title || !date) {
    return { error: "Title and date are required" }
  }

  // Find the event to check ownership
  const existingEvent = await prisma.event.findUnique({ where: { id } })
  if (!existingEvent) {
    return { error: "Event not found" }
  }
  if (existingEvent.authorId !== userId) {
    return { error: "Unauthorized" }
  }

  await prisma.event.update({
    where: { id },
    data: {
      title,
      date: new Date(date),
      notes: notes || null,
    },
  })

  revalidatePath("/events/" + id)
  redirect("/events/" + id)
}

export async function deleteEvent(id: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  // Find the event to check ownership
  const existingEvent = await prisma.event.findUnique({ where: { id } })
  if (!existingEvent) {
    return { error: "Event not found" }
  }
  if (existingEvent.authorId !== userId) {
    return { error: "Unauthorized" }
  }

  await prisma.event.delete({ where: { id } })
  revalidatePath("/events")
  redirect("/events")
}
