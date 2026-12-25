"use server"

import { revalidatePath } from "next/cache"
import { protectedMutation } from "@/lib/core/server"
import type { AdminUser, Profile, UserRole } from "@/lib/types/user"

export const updateProfile = async (data: {
  name: string
  phone: string
  bio: string
  image: string
}) => {
  const result = await protectedMutation<Profile>("/api/users/me", "PATCH", data)
  if (result.ok) {
    revalidatePath("/dashboard", "layout")
    revalidatePath("/profile")
  }
  return result
}

// google sign ups land on the onboarding page and pick a role once
export const chooseRole = async (role: "patient" | "operator") => {
  const result = await protectedMutation<Profile>("/api/users/role", "PATCH", { role })
  if (result.ok) revalidatePath("/", "layout")
  return result
}

export const blockUser = async (id: string, isBlocked: boolean) => {
  const result = await protectedMutation<AdminUser>(`/api/admin/users/${id}/block`, "PATCH", {
    isBlocked,
  })
  if (result.ok) revalidatePath("/dashboard/admin", "layout")
  return result
}

export const changeUserRole = async (id: string, role: UserRole) => {
  const result = await protectedMutation<AdminUser>(`/api/admin/users/${id}/role`, "PATCH", {
    role,
  })
  if (result.ok) revalidatePath("/dashboard/admin", "layout")
  return result
}

export const saveDoctorToWishlist = async (doctorId: string) => {
  const result = await protectedMutation<{ saved: boolean }>("/api/wishlist", "POST", { doctorId })
  if (result.ok) revalidatePath("/dashboard/patient/wishlist")
  return result
}

export const removeDoctorFromWishlist = async (doctorId: string) => {
  const result = await protectedMutation<{ removed: boolean }>(
    `/api/wishlist/${doctorId}`,
    "DELETE"
  )
  if (result.ok) revalidatePath("/dashboard/patient/wishlist")
  return result
}
