"use server"

import { revalidatePath } from "next/cache"
import { authFetch, protectedMutation } from "@/lib/core/server"
import type { Appointment, AppointmentStatus, Medicine } from "@/lib/types/appointment"

const refresh = () => {
  revalidatePath("/dashboard/patient", "layout")
  revalidatePath("/dashboard/operator", "layout")
  revalidatePath("/dashboard/admin", "layout")
}

export const bookAppointment = async (slotId: string, symptoms: string) => {
  const result = await protectedMutation<Appointment>("/api/appointments", "POST", {
    slotId,
    symptoms,
  })
  if (result.ok) refresh()
  return result
}

export const cancelAppointment = async (id: string) => {
  const result = await protectedMutation<Appointment>(`/api/appointments/${id}/cancel`, "PATCH")
  if (result.ok) refresh()
  return result
}

export const advanceAppointment = async (id: string, status: AppointmentStatus) => {
  const result = await protectedMutation<Appointment>(`/api/appointments/${id}/status`, "PATCH", {
    status,
  })
  if (result.ok) refresh()
  return result
}

export const setAttendance = async (id: string, attended: boolean) => {
  const result = await protectedMutation<Appointment>(
    `/api/appointments/${id}/attendance`,
    "PATCH",
    { attended }
  )
  if (result.ok) refresh()
  return result
}

export const savePrescription = async (
  id: string,
  data: {
    diagnosis: string
    medicines: Medicine[]
    advice: string
    followUpDate: string
    consultationNote: string
  }
) => {
  const result = await protectedMutation<Appointment>(
    `/api/appointments/${id}/prescription`,
    "POST",
    data
  )
  if (result.ok) refresh()
  return result
}

export const submitReview = async (appointmentId: string, rating: number, comment: string) => {
  const result = await protectedMutation("/api/reviews", "POST", {
    appointmentId,
    rating,
    comment,
  })
  if (result.ok) {
    refresh()
    revalidatePath("/doctors")
  }
  return result
}

// the queue card loads this on demand, so the list page stays light
export const loadPatientHistory = async (appointmentId: string) => {
  try {
    const data = await authFetch<Appointment[]>(`/api/appointments/${appointmentId}/history`)
    return { ok: true as const, data }
  } catch (error) {
    if ((error as { digest?: string })?.digest?.startsWith("NEXT_REDIRECT")) throw error
    return { ok: false as const, data: [] as Appointment[] }
  }
}
