import "server-only"
import { authFetch } from "@/lib/core/server"
import type { Doctor } from "@/lib/types/doctor"
import type { Profile } from "@/lib/types/user"

export const getMyProfile = () => authFetch<Profile>("/api/users/me")

export const getWishlist = () => authFetch<Doctor[]>("/api/wishlist")
