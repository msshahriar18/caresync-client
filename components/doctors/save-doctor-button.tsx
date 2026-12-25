"use client"

import { useState } from "react"
import { Heart, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { saveDoctorToWishlist } from "@/lib/actions/users"
import { notify } from "@/lib/notify"

export function SaveDoctorButton({ doctorId }: { doctorId: string }) {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const save = async () => {
    setSaving(true)
    const result = await saveDoctorToWishlist(doctorId)
    setSaving(false)

    if (!result.ok) {
      notify.error("Could not save", result.message)
      return
    }
    setSaved(true)
    notify.success("Saved", "You can find this doctor under Saved Specialists.")
  }

  return (
    <Button
      variant="outline"
      className="mt-3 h-11 w-full"
      onClick={save}
      disabled={saving || saved}
    >
      {saving ? <Loader2 className="animate-spin" /> : <Heart className="size-4" />}
      {saved ? "Saved to your list" : "Save this specialist"}
    </Button>
  )
}
