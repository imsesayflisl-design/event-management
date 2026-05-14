"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { createClient } from "@/lib/supabase/server"

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/login")
}

export async function createEvent(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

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
    },
  })

  revalidatePath("/events")
  redirect("/events")
}

export async function updateEvent(id: string, formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  const date = formData.get("date") as string
  const notes = formData.get("notes") as string

  if (!title || !date) {
    return { error: "Title and date are required" }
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
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Unauthorized")

  await prisma.event.delete({ where: { id } })
  revalidatePath("/events")
  redirect("/events")
}
