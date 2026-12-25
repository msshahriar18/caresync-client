import "server-only"
import { authFetch } from "@/lib/core/server"
import type { Appointment } from "@/lib/types/appointment"
import type { Department, DoctorProfile } from "@/lib/types/doctor"
import type { Transaction } from "@/lib/types/transaction"
import type { AdminUser } from "@/lib/types/user"

export const getAdminDoctors = (query: string) =>
  authFetch<DoctorProfile[]>(`/api/admin/doctors${query ? `?${query}` : ""}`)

export const getAdminUsers = (query: string) =>
  authFetch<AdminUser[]>(`/api/admin/users${query ? `?${query}` : ""}`)

export const getAdminAppointments = (query: string) =>
  authFetch<Appointment[]>(`/api/admin/appointments${query ? `?${query}` : ""}`)

export const getAdminTransactions = (query: string) =>
  authFetch<Transaction[]>(`/api/admin/transactions${query ? `?${query}` : ""}`)

export const getAdminDepartments = () => authFetch<Department[]>("/api/departments")
