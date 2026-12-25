export type UserRole = "patient" | "operator" | "admin"

export type Profile = {
  _id: string
  name: string
  email: string
  image: string | null
  role: UserRole
  phone: string
  bio: string
  isBlocked?: boolean
  createdAt: string
}

export type AdminUser = {
  _id: string
  name: string
  email: string
  image?: string | null
  role: UserRole
  isBlocked?: boolean
  phone?: string
  createdAt: string
}

export const ROLE_LABEL: Record<UserRole, string> = {
  patient: "Patient",
  operator: "Doctor",
  admin: "Admin",
}

export const dashboardPath = (role?: string | null) => {
  if (role === "admin") return "/dashboard/admin"
  if (role === "operator") return "/dashboard/operator"
  return "/dashboard/patient"
}

export const appointmentsPath = (role?: string | null) => {
  if (role === "admin") return "/dashboard/admin/appointments"
  if (role === "operator") return "/dashboard/operator/queue"
  return "/dashboard/patient/appointments"
}
