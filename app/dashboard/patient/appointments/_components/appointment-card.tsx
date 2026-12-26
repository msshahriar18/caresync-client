"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, Download, FileText, Loader2, MapPin, Star, Video } from "lucide-react"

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
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { Field } from "@/components/shared/field"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { cancelAppointment, submitReview } from "@/lib/actions/appointments"
import { startPayment } from "@/lib/actions/payments"
import { formatDate, formatMoney, formatTimeRange } from "@/lib/formatters"
import { notify } from "@/lib/notify"
import { downloadPrescription } from "@/lib/pdf/prescription"
import type { Appointment } from "@/lib/types/appointment"
import { cn } from "@/lib/utils"

export function AppointmentCard({ appointment }: { appointment: Appointment }) {
  const router = useRouter()
  const [paying, setPaying] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [reviewError, setReviewError] = useState("")
  const [savingReview, setSavingReview] = useState(false)

  const canCancel = ["pending", "confirmed"].includes(appointment.status)
  const canPay = appointment.status === "pending" && appointment.paymentStatus === "unpaid"
  const canReview = appointment.status === "completed" && !appointment.hasReview

  const handlePay = async () => {
    setPaying(true)
    const result = await startPayment(appointment._id)
    if (!result.ok) {
      setPaying(false)
      notify.error("Payment could not start", result.message)
      return
    }
    window.location.href = result.data.url
  }

  const handleCancel = async () => {
    const result = await cancelAppointment(appointment._id)
    if (!result.ok) {
      notify.error("Could not cancel", result.message)
      return false
    }
    notify.success("Appointment cancelled", "The slot is free for someone else now.")
    router.refresh()
  }

  const handleReview = async () => {
    if (comment.trim().length < 5) {
      setReviewError("Please write a few words about your visit")
      return
    }
    setReviewError("")
    setSavingReview(true)
    const result = await submitReview(appointment._id, rating, comment.trim())
    setSavingReview(false)

    if (!result.ok) {
      notify.error("Could not save your review", result.message)
      return
    }
    notify.success("Thanks for the feedback")
    setReviewOpen(false)
    router.refresh()
  }

  return (
    <article className="rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-start gap-4">
        <UserAvatar
          src={appointment.doctor?.image}
          name={appointment.doctor?.name}
          className="size-12"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-sans text-base font-semibold">{appointment.doctor?.name}</h3>
            <StatusBadge status={appointment.status} />
            {appointment.paymentStatus === "unpaid" && appointment.status !== "cancelled" ? (
              <StatusBadge status="unpaid" />
            ) : null}
          </div>
          <p className="text-sm text-primary">{appointment.doctor?.department}</p>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span>{formatDate(appointment.date)}</span>
            <span>{formatTimeRange(appointment.startTime, appointment.endTime)}</span>
            <span className="flex items-center gap-1">
              {appointment.mode === "online" ? (
                <Video className="size-3.5" />
              ) : (
                <MapPin className="size-3.5" />
              )}
              {appointment.mode === "online" ? "Online" : appointment.doctor?.clinicName}
            </span>
            <span className="font-medium text-foreground">{formatMoney(appointment.fee)}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-secondary/50 px-4 py-3 text-sm">
        <span className="font-medium">Your note: </span>
        {appointment.symptoms}
      </p>

      {appointment.prescription ? (
        <div className="mt-3 rounded-xl border p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <FileText className="size-4 text-primary" /> Prescription issued
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{appointment.prescription.diagnosis}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {appointment.prescription.medicines.length} medicine
            {appointment.prescription.medicines.length === 1 ? "" : "s"} prescribed
          </p>
        </div>
      ) : null}

      {appointment.cancelReason ? (
        <p className="mt-3 text-sm text-muted-foreground">{appointment.cancelReason}</p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        {canPay ? (
          <Button size="sm" className="h-9" onClick={handlePay} disabled={paying}>
            {paying ? <Loader2 className="animate-spin" /> : <CreditCard className="size-4" />}
            Pay now
          </Button>
        ) : null}

        {appointment.prescription ? (
          <Button
            size="sm"
            variant="outline"
            className="h-9"
            onClick={() => downloadPrescription(appointment)}
          >
            <Download className="size-4" /> Prescription
          </Button>
        ) : null}

        {canReview ? (
          <Button size="sm" variant="outline" className="h-9" onClick={() => setReviewOpen(true)}>
            <Star className="size-4" /> Write a review
          </Button>
        ) : null}

        {appointment.status === "completed" && appointment.hasReview ? (
          <span className="inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground">
            <Star className="size-4 fill-warning text-warning" /> Review submitted
          </span>
        ) : null}

        {canCancel ? (
          <ConfirmDialog
            trigger={
              <Button size="sm" variant="outline" className="h-9 text-destructive">
                Cancel
              </Button>
            }
            title="Cancel this appointment?"
            description="The slot goes back to the doctor's schedule. Paid consultations are refunded by support within three working days."
            confirmLabel="Yes, cancel it"
            destructive
            onConfirm={handleCancel}
          />
        ) : null}
      </div>

      <Dialog open={reviewOpen} onOpenChange={(open) => !savingReview && setReviewOpen(open)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>How was your consultation?</DialogTitle>
            <DialogDescription>
              Your feedback helps other patients choose {appointment.doctor?.name}.
            </DialogDescription>
          </DialogHeader>

          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} star${star === 1 ? "" : "s"}`}
              >
                <Star
                  className={cn(
                    "size-7 transition-colors",
                    star <= rating ? "fill-warning text-warning" : "text-muted-foreground/40"
                  )}
                />
              </button>
            ))}
          </div>

          <Field label="Your review" htmlFor="comment" error={reviewError} required>
            <Textarea
              id="comment"
              rows={4}
              maxLength={500}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Was the doctor on time? Did the advice help?"
            />
          </Field>

          <DialogFooter>
            <Button
              variant="outline"
              className="h-11"
              disabled={savingReview}
              onClick={() => setReviewOpen(false)}
            >
              Not now
            </Button>
            <Button className="h-11" disabled={savingReview} onClick={handleReview}>
              {savingReview ? <Loader2 className="animate-spin" /> : null}
              Submit review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  )
}
