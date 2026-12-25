"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { blockUser, changeUserRole } from "@/lib/actions/users"
import { notify } from "@/lib/notify"
import type { AdminUser, UserRole } from "@/lib/types/user"

const ROLE_ITEMS = [
  { value: "patient", label: "Patient" },
  { value: "operator", label: "Doctor" },
  { value: "admin", label: "Admin" },
]

export function UserActions({ user, isSelf }: { user: AdminUser; isSelf: boolean }) {
  const router = useRouter()
  const [changing, setChanging] = useState(false)

  const handleRole = async (role: UserRole) => {
    if (role === user.role) return
    setChanging(true)
    const result = await changeUserRole(user._id, role)
    setChanging(false)

    if (!result.ok) {
      notify.error("Could not change the role", result.message)
      return
    }
    notify.success("Role updated", "That user has been signed out everywhere.")
    router.refresh()
  }

  const handleBlock = async () => {
    const result = await blockUser(user._id, !user.isBlocked)
    if (!result.ok) {
      notify.error("Could not update", result.message)
      return false
    }
    notify.success(user.isBlocked ? "User unblocked" : "User blocked")
    router.refresh()
  }

  if (isSelf || user.role === "admin") {
    return <span className="text-xs text-muted-foreground">{isSelf ? "This is you" : "Admin"}</span>
  }

  return (
    <div className="flex items-center justify-end gap-2">
      {changing ? <Loader2 className="size-4 animate-spin text-muted-foreground" /> : null}

      <Select
        value={user.role}
        items={ROLE_ITEMS}
        onValueChange={(value) => handleRole(String(value) as UserRole)}
      >
        <SelectTrigger className="h-9 w-32" aria-label={`Role for ${user.name}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROLE_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <ConfirmDialog
        trigger={
          <Button size="sm" variant="outline" className="h-9">
            {user.isBlocked ? "Unblock" : "Block"}
          </Button>
        }
        title={user.isBlocked ? "Unblock this account?" : "Block this account?"}
        description={
          user.isBlocked
            ? "They will be able to sign in and use CareSync again."
            : "They are signed out everywhere and cannot sign in or use the api until you unblock them."
        }
        confirmLabel={user.isBlocked ? "Unblock" : "Block"}
        destructive={!user.isBlocked}
        onConfirm={handleBlock}
      />
    </div>
  )
}
