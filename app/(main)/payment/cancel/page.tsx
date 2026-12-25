import type { Metadata } from "next"
import Link from "next/link"
import { CircleSlash } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Payment cancelled" }

export default function PaymentCancelPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <div className="mx-auto max-w-lg rounded-3xl border bg-card p-8 text-center sm:p-10">
        <CircleSlash className="mx-auto size-14 text-muted-foreground" />
        <h1 className="mt-5 text-2xl font-semibold">Payment cancelled</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You closed the payment before it finished, so the booking was not confirmed. The slot is
          back in the doctor&apos;s schedule and you can book it again.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button className="h-11 px-6" render={<Link href="/doctors" />} nativeButton={false}>
            Back to specialists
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
