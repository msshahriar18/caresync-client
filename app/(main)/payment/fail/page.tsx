import type { Metadata } from "next"
import Link from "next/link"
import { XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Payment failed" }

export default function PaymentFailPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <div className="mx-auto max-w-lg rounded-3xl border bg-card p-8 text-center sm:p-10">
        <XCircle className="mx-auto size-14 text-destructive" />
        <h1 className="mt-5 text-2xl font-semibold">Payment failed</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The gateway could not complete this payment, so the appointment was not confirmed. The
          slot has been released and nothing was charged to you.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button className="h-11 px-6" render={<Link href="/doctors" />} nativeButton={false}>
            Try another slot
          </Button>
          <Button
            variant="outline"
            className="h-11 px-6"
            render={<Link href="/dashboard/patient/appointments" />}
            nativeButton={false}
          >
            My appointments
          </Button>
        </div>
      </div>
    </div>
  )
}
