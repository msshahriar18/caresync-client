"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Stethoscope, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import { chooseRole } from "@/lib/actions/users"
import { notify } from "@/lib/notify"
import { dashboardPath } from "@/lib/types/user"
import { cn } from "@/lib/utils"

const OPTIONS = [
  {
    value: "patient" as const,
    title: "I am looking for care",
    text: "Search specialists, book a slot and keep your visit history in one place.",
    icon: UserRound,
  },
  {
    value: "operator" as const,
    title: "I am a doctor or clinic",
    text: "Publish your consultation slots and manage your patient queue.",
    icon: Stethoscope,
  },
]

export function RolePicker() {
  const router = useRouter()
  const [role, setRole] = useState<"patient" | "operator">("patient")
  const [loading, setLoading] = useState(false)

  const handleContinue = async () => {
    setLoading(true)
    const result = await chooseRole(role)
    setLoading(false)

    if (!result.ok) {
      notify.error("Could not save", result.message)
      return
    }
    notify.success("You're all set!")
    router.replace(dashboardPath(result.data.role))
    router.refresh()
  }

  return (
    <div className="mt-8 flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setRole(option.value)}
            aria-pressed={role === option.value}
            className={cn(
              "rounded-2xl border p-5 text-left transition-colors",
              role === option.value
                ? "border-primary bg-secondary/60 ring-2 ring-primary/15"
                : "hover:border-primary/40"
            )}
          >
            <option.icon
              className={cn(
                "size-6",
                role === option.value ? "text-primary" : "text-muted-foreground"
              )}
            />
            <p className="mt-3 font-semibold">{option.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{option.text}</p>
          </button>
        ))}
      </div>

      <Button onClick={handleContinue} disabled={loading} className="h-11">
        {loading ? <Loader2 className="animate-spin" /> : null}
        Continue to dashboard
      </Button>
    </div>
  )
}
