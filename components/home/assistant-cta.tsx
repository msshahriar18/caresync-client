import Link from "next/link"
import { ArrowRight, MessageCircleHeart, ShieldAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/home/reveal"
import { AI_DISCLAIMER, EMERGENCY_HELPLINE } from "@/lib/constants"

export function AssistantCta() {
  return (
    <section className="container-page py-16 sm:py-20">
      <Reveal>
        <div className="grid gap-8 rounded-3xl border bg-card p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <MessageCircleHeart className="size-6" />
            </span>
            <h2 className="mt-5 text-2xl font-semibold sm:text-3xl">
              Not sure which doctor you need?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Describe what you are feeling and the CareSync Health Assistant will point you to the
              right department and show you specialists who are open for booking.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">{AI_DISCLAIMER}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="h-11 px-6" render={<Link href="/ai-assistant" />} nativeButton={false}>
                Ask the assistant <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="h-11 px-6"
                render={<Link href="/how-it-works" />}
                nativeButton={false}
              >
                How it works
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-destructive/25 bg-destructive/5 p-6">
            <span className="flex size-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
              <ShieldAlert className="size-5" />
            </span>
            <h3 className="mt-4 font-sans text-base font-semibold">This is not emergency care</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              For chest pain, trouble breathing, heavy bleeding, stroke signs or loss of
              consciousness, call {EMERGENCY_HELPLINE} or go to the nearest hospital immediately.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
