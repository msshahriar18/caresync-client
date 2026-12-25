"use server"

import { revalidatePath } from "next/cache"
import { protectedMutation } from "@/lib/core/server"
import type { DoctorProfile, VerificationStatus } from "@/lib/types/doctor"

export type DoctorProfileInput = {
  name: string
  department: string
  specialization: string
  degrees: string
  bmdcNumber: string
  experienceYears: number
  consultationFee: number
  clinicName: string
  city: string
  address: string
  about: string
  licenseDocs: string[]
}

const refresh = () => {
  revalidatePath("/dashboard/operator", "layout")
  revalidatePath("/dashboard/admin", "layout")
  revalidatePath("/doctors")
  revalidatePath("/")
}

export const saveDoctorProfile = async (data: DoctorProfileInput) => {
  const result = await protectedMutation<DoctorProfile>("/api/operator/profile", "POST", data)
  if (result.ok) refresh()
  return result
}

// admin only, the api checks the role again
export const reviewDoctor = async (id: string, verificationStatus: VerificationStatus) => {
  const result = await protectedMutation<DoctorProfile>(
    `/api/admin/doctors/${id}/verify`,
    "PATCH",
    { verificationStatus }
  )
  if (result.ok) refresh()
  return result
}

export const setDoctorBadge = async (id: string, isVerified: boolean) => {
  const result = await protectedMutation<DoctorProfile>(`/api/admin/doctors/${id}/badge`, "PATCH", {
    isVerified,
  })
  if (result.ok) refresh()
  return result
}

export const suspendDoctor = async (id: string, isSuspended: boolean) => {
  const result = await protectedMutation<DoctorProfile>(
    `/api/admin/doctors/${id}/suspend`,
    "PATCH",
    { isSuspended }
  )
  if (result.ok) refresh()
  return result
}
