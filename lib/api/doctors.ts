import "server-only"
import { API_URL, authFetch, publicFetch } from "@/lib/core/server"
import type {
  Department,
  Doctor,
  DoctorListResponse,
  DoctorProfile,
  DoctorReview,
} from "@/lib/types/doctor"
import type { Slot } from "@/lib/types/slot"

export const getDoctors = (query: string) =>
  publicFetch<DoctorListResponse>(`/api/doctors?${query}`)

export const getFeaturedDoctors = async () => {
  try {
    return await publicFetch<Doctor[]>("/api/doctors/featured")
  } catch {
    return []
  }
}

export const getDepartments = async () => {
  try {
    return await publicFetch<Department[]>("/api/departments")
  } catch {
    return []
  }
}

// returns null for a missing doctor so the page can show a proper message
export const getDoctorById = async (
  id: string
): Promise<{ doctor: Doctor | null; message?: string }> => {
  const res = await fetch(`${API_URL}/api/doctors/${encodeURIComponent(id)}`, {
    cache: "no-store",
  })
  if (res.ok) return { doctor: await res.json() }

  const body = await res.json().catch(() => null)
  if (res.status === 400 || res.status === 404) {
    return { doctor: null, message: body?.message || "Doctor not found" }
  }
  throw new Error(body?.message || "Could not load this doctor")
}

export const getDoctorSlots = async (id: string) => {
  try {
    return await publicFetch<Slot[]>(`/api/doctors/${encodeURIComponent(id)}/slots`)
  } catch {
    return []
  }
}

export const getDoctorReviews = async (id: string) => {
  try {
    return await publicFetch<DoctorReview[]>(`/api/doctors/${encodeURIComponent(id)}/reviews`)
  } catch {
    return []
  }
}

export const getMyDoctorProfile = () => authFetch<DoctorProfile | null>("/api/operator/profile")
