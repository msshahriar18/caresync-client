"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { CalendarX2, Loader2, MapPin, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { bookAppointment } from "@/lib/actions/appointments"
import { startPayment } from "@/lib/actions/payments"
import { formatMoney, formatTime, relativeDay } from "@/lib/formatters"
import { notify } from "@/lib/notify"
import type { Slot } from "@/lib/types/slot"
import { cn } from "@/lib/utils"

export function SlotBooking({
  doctorName,
  slots,
  canBook,
  blockedReason,
}: {
  doctorName: string
  slots: Slot[]
  canBook: boolean
  blockedReason?: string
}) {
  const router = useRouter()

  const byDate = useMemo(() => {
    const groups = new Map<string, Slot[]>()
    slots.forEach((slot) => {
      groups.set(slot.date, [...(groups.get(slot.date) ?? []), slot])
    })
    return [...groups.entries()]
  }, [slots])

  const [activeDate, setActiveDate] = useState(byDate[0]?.[0] ?? "")
  const [selected, setSelected] = useState<Slot | null>(null)
  const [symptoms, setSymptoms] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const daySlots = byDate.find(([date]) => date === activeDate)?.[1] ?? []

  if (slots.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed bg-card p-8 text-center">
        <CalendarX2 className="mx-auto size-8 text-muted-foreground" />
        <p className="mt-3 font-semibold">No open slots right now</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {doctorName} has not published new consultation times yet. Please check again soon.
        </p>
      </div>
    )
  }

  const handleConfirm = async () => {
    if (!selected) return
    if (symptoms.trim().length < 10) {
      setError("Please describe your symptoms in at least 10 characters")
      return
    }

    setError("")
    setLoading(true)

    const booking = await bookAppointment(selected._id, symptoms.trim())
    if (!booking.ok) {
      setLoading(false)
      notify.error("Could not book this slot", booking.message)
      router.refresh()
      return
    }

    const payment = await startPayment(booking.data._id)
    if (!payment.ok) {
      setLoading(false)
      notify.error("Payment could not start", payment.message)
      router.push("/dashboard/patient/appointments")
      return
    }

    // leaves the app for the sslcommerz gateway page
    window.location.href = payment.data.url
  }

  return (
    <div className="rounded-2xl border bg-card p-5">
      <h2 className="font-sans text-base font-semibold">Pick a consultation slot</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Slots are held for 20 minutes while you complete the payment.
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {byDate.map(([date, items]) => (
          <button
            key={date}
            type="button"
            onClick={() => setActiveDate(date)}
            aria-pressed={activeDate === date}
            className={cn(
              "shrink-0 rounded-xl border px-3.5 py-2 text-left transition-colors",
              activeDate === date
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:border-primary/40"
            )}
          >
            <span className="block text-sm font-semibold">{relativeDay(date)}</span>
            <span
              className={cn(
                "text-xs",
                activeDate === date ? "text-primary-foreground/80" : "text-muted-foreground"
              )}
            >
              {items.length} {items.length === 1 ? "slot" : "slots"}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {daySlots.map((slot) => (
          <button
            key={slot._id}
            type="button"
            disabled={!canBook}
            onClick={() => {
              setSelected(slot)
              setSymptoms("")
              setError("")
            }}
            className={cn(
              "flex items-center justify-between rounded-xl border p-3 text-left transition-colors",
              canBook ? "hover:border-primary" : "cursor-not-allowed opacity-60"
            )}
          >
            <span>
              <span className="block text-sm font-semibold">
                {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                {slot.mode === "online" ? (
                  <Video className="size-3" />
                ) : (
                  <MapPin className="size-3" />
                )}
                {slot.mode === "online" ? "Online" : "In-person"}
              </span>
            </span>
            <span className="text-sm font-semibold text-primary">{formatMoney(slot.fee)}</span>
          </button>
        ))}
      </div>

      {!canBook ? (
        <p className="mt-4 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
          {blockedReason}
        </p>
      ) : null}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !loading && !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Confirm your appointment</DialogTitle>
            <DialogDescription>
              {doctorName}
              {selected ? (
                <>
                  {" "}
                  · {relativeDay(selected.date)}, {formatTime(selected.startTime)} ·{" "}
                  {selected.mode === "online" ? "Online" : "In-person"}
                </>
              ) : null}
            </DialogDescription>
          </DialogHeader>

          <Field
            label="Why are you booking this visit?"
            htmlFor="symptoms"
            error={error}
            hint="The doctor sees this before your consultation"
            required
          >
            <Textarea
              id="symptoms"
              rows={4}
              maxLength={1000}
              value={symptoms}
              onChange={(event) => setSymptoms(event.target.value)}
              placeholder="For example: fever for 3 days, sore throat and body ache"
            />
          </Field>

          <div className="flex items-center justify-between rounded-xl bg-secondary/60 px-4 py-3 text-sm">
            <span className="text-muted-foreground">Consultation fee</span>
            <span className="font-heading text-lg font-semibold">
              {selected ? formatMoney(selected.fee) : null}
            </span>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              className="h-11"
              disabled={loading}
              onClick={() => setSelected(null)}
            >
              Cancel
            </Button>
            <Button className="h-11" disabled={loading} onClick={handleConfirm}>
              {loading ? <Loader2 className="animate-spin" /> : null}
              {loading ? "Opening gateway..." : "Confirm and pay"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
