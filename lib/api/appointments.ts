import "server-only"
import { authFetch } from "@/lib/core/server"
import type { Appointment } from "@/lib/types/appointment"

export const getMyAppointments = (status?: string) =>
  authFetch<Appointment[]>(
    `/api/appointments/my${status ? `?status=${encodeURIComponent(status)}` : ""}`
  )

export const getPatientQueue = (query: string) =>
  authFetch<Appointment[]>(`/api/appointments/queue${query ? `?${query}` : ""}`)

export const getAppointmentById = (id: string) =>
  authFetch<Appointment>(`/api/appointments/${encodeURIComponent(id)}`)
