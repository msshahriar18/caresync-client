"use server"

import { revalidatePath } from "next/cache"
import { API_URL, protectedMutation } from "@/lib/core/server"
import type { Department } from "@/lib/types/doctor"

export type TicketInput = { name: string; email: string; subject: string; message: string }

// the contact form is open to visitors, so it does not need a token
export const submitTicket = async (data: TicketInput) => {
  try {
    const res = await fetch(`${API_URL}/api/tickets`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
      cache: "no-store",
    })
    if (!res.ok) {
      const body = await res.json().catch(() => null)
      return { ok: false as const, message: body?.message || "Could not send your message" }
    }
    return { ok: true as const, data: null }
  } catch {
    return { ok: false as const, message: "Could not reach the server. Please try again." }
  }
}

const refreshDepartments = () => {
  revalidatePath("/dashboard/admin/departments")
  revalidatePath("/departments")
  revalidatePath("/")
}

export const createDepartment = async (data: {
  name: string
  description: string
  icon: string
}) => {
  const result = await protectedMutation<Department>("/api/admin/departments", "POST", data)
  if (result.ok) refreshDepartments()
  return result
}

export const updateDepartment = async (
  id: string,
  data: { description: string; icon: string }
) => {
  const result = await protectedMutation<Department>(`/api/admin/departments/${id}`, "PATCH", data)
  if (result.ok) refreshDepartments()
  return result
}

export const deleteDepartment = async (id: string) => {
  const result = await protectedMutation<{ deleted: boolean }>(
    `/api/admin/departments/${id}`,
    "DELETE"
  )
  if (result.ok) refreshDepartments()
  return result
}
