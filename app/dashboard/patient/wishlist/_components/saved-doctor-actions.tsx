"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { HeartOff } from "lucide-react"

import { Button } from "@/components/ui/button"
import { removeDoctorFromWishlist } from "@/lib/actions/users"
import { notify } from "@/lib/notify"

export function SavedDoctorActions({ doctorId }: { doctorId: string }) {
  const router = useRouter()

  const remove = async () => {
    const result = await removeDoctorFromWishlist(doctorId)
    if (!result.ok) {
      notify.error("Could not remove", result.message)
      return
    }
    notify.success("Removed from saved specialists")
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="outline"
        className="h-9"
        aria-label="Remove from saved"
        onClick={remove}
      >
        <HeartOff className="size-4" />
      </Button>
      <Button
        size="sm"
        className="h-9"
        render={<Link href={`/doctors/${doctorId}`} />}
        nativeButton={false}
      >
        Book
      </Button>
    </div>
  )
}
