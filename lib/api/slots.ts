import "server-only"
import { authFetch } from "@/lib/core/server"
import type { Slot } from "@/lib/types/slot"

export const getMySlots = (date?: string) =>
  authFetch<Slot[]>(`/api/slots/my${date ? `?date=${encodeURIComponent(date)}` : ""}`)
