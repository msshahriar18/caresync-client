"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CalendarPlus, Loader2, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { Field } from "@/components/shared/field"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { createSlot, deleteSlot } from "@/lib/actions/slots"
import { CONSULTATION_MODES } from "@/lib/constants"
import { formatMoney, formatTimeRange, relativeDay } from "@/lib/formatters"
import { notify } from "@/lib/notify"
import type { Slot } from "@/lib/types/slot"

const today = () => new Date().toISOString().slice(0, 10)

export function SlotManager({ slots, defaultFee }: { slots: Slot[]; defaultFee: number }) {
  const router = useRouter()
  const [form, setForm] = useState({
    date: today(),
    startTime: "10:00",
    endTime: "10:30",
    fee: String(defaultFee || 500),
    mode: "in-person",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const grouped = slots.reduce<Record<string, Slot[]>>((acc, slot) => {
    acc[slot.date] = [...(acc[slot.date] ?? []), slot]
    return acc
  }, {})

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const next: Record<string, string> = {}
    if (!form.date) next.date = "Pick a date"
    else if (form.date < today()) next.date = "Date cannot be in the past"
    if (!form.startTime || !form.endTime) next.startTime = "Pick a start and end time"
    else if (form.endTime <= form.startTime) next.endTime = "End time must be after the start time"
    const fee = Number(form.fee)
    if (!Number.isFinite(fee) || fee < 100) next.fee = "Fee must be at least 100 BDT"
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const result = await createSlot({
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      fee,
      mode: form.mode,
    })
    setSaving(false)

    if (!result.ok) {
      notify.error("Slot not created", result.message)
      return
    }

    notify.success("Slot published", "Patients can book this time now.")
    router.refresh()
  }

  const handleDelete = async (slot: Slot) => {
    const result = await deleteSlot(slot._id)
    if (!result.ok) {
      notify.error("Could not remove the slot", result.message)
      return false
    }
    notify.success("Slot removed")
    router.refresh()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={handleCreate} noValidate className="h-fit rounded-2xl border bg-card p-6">
        <h2 className="font-sans text-base font-semibold">Add a consultation slot</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Two slots on the same day cannot overlap, so your schedule stays clean.
        </p>

        <div className="mt-5 grid gap-5">
          <Field label="Date" htmlFor="date" error={errors.date} required>
            <Input
              id="date"
              type="date"
              min={today()}
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
              className="h-11"
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Start" htmlFor="startTime" error={errors.startTime} required>
              <Input
                id="startTime"
                type="time"
                value={form.startTime}
                onChange={(event) => setForm({ ...form, startTime: event.target.value })}
                className="h-11"
              />
            </Field>
            <Field label="End" htmlFor="endTime" error={errors.endTime} required>
              <Input
                id="endTime"
                type="time"
                value={form.endTime}
                onChange={(event) => setForm({ ...form, endTime: event.target.value })}
                className="h-11"
              />
            </Field>
          </div>

          <Field label="Fee (BDT)" htmlFor="fee" error={errors.fee} required>
            <Input
              id="fee"
              type="number"
              min={100}
              value={form.fee}
              onChange={(event) => setForm({ ...form, fee: event.target.value })}
              className="h-11"
            />
          </Field>

          <Field label="Mode" required>
            <Select
              value={form.mode}
              items={CONSULTATION_MODES}
              onValueChange={(value) => setForm({ ...form, mode: String(value) })}
            >
              <SelectTrigger className="h-11 w-full" aria-label="Consultation mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CONSULTATION_MODES.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <p className="text-xs text-muted-foreground">
            Your name and chamber are added from your profile, you do not need to type them.
          </p>

          <Button type="submit" disabled={saving} className="h-11">
            {saving ? <Loader2 className="animate-spin" /> : <CalendarPlus className="size-4" />}
            Publish slot
          </Button>
        </div>
      </form>

      <div>
        {slots.length === 0 ? (
          <EmptyState
            icon={CalendarPlus}
            title="No slots published yet"
            description="Add your chamber hours on the left and patients can start booking them."
          />
        ) : (
          <div className="space-y-5">
            {Object.entries(grouped).map(([date, items]) => (
              <section key={date} className="rounded-2xl border bg-card p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-sm font-semibold">{relativeDay(date)}</h3>
                  <span className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? "slot" : "slots"}
                  </span>
                </div>

                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {items.map((slot) => (
                    <li
                      key={slot._id}
                      className="flex items-center justify-between gap-3 rounded-xl border p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">
                          {formatTimeRange(slot.startTime, slot.endTime)}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {slot.mode === "online" ? "Online" : "In-person"} ·{" "}
                          {formatMoney(slot.fee)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={slot.status} />
                        {slot.status === "open" ? (
                          <ConfirmDialog
                            trigger={
                              <Button
                                size="icon"
                                variant="ghost"
                                className="size-8 text-destructive"
                                aria-label="Remove slot"
                              >
                                <Trash2 className="size-4" />
                              </Button>
                            }
                            title="Remove this slot?"
                            description="Patients will no longer see this time in your schedule."
                            confirmLabel="Remove"
                            destructive
                            onConfirm={() => handleDelete(slot)}
                          />
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
