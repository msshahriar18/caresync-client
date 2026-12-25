"use server"

import { revalidatePath } from "next/cache"
import { protectedMutation } from "@/lib/core/server"
import type { Slot } from "@/lib/types/slot"

export type SlotInput = {
  date: string
  startTime: string
  endTime: string
  fee: number
  mode: string
}

const refresh = () => {
  revalidatePath("/dashboard/operator", "layout")
  revalidatePath("/doctors")
}

export const createSlot = async (data: SlotInput) => {
  const result = await protectedMutation<Slot>("/api/slots", "POST", data)
  if (result.ok) refresh()
  return result
}

export const updateSlot = async (id: string, data: SlotInput) => {
  const result = await protectedMutation<Slot>(`/api/slots/${id}`, "PATCH", data)
  if (result.ok) refresh()
  return result
}

export const deleteSlot = async (id: string) => {
  const result = await protectedMutation<{ deleted: boolean }>(`/api/slots/${id}`, "DELETE")
  if (result.ok) refresh()
  return result
}
