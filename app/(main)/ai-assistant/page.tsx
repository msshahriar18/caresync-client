import type { Metadata } from "next"
import { Info } from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"
import { requireUser } from "@/lib/core/server"
import { AI_DISCLAIMER } from "@/lib/constants"
import { AssistantChat } from "./_components/assistant-chat"

// the page reads the session, so it is never a static page
export const dynamic = "force-dynamic"


export const metadata: Metadata = {
  title: "AI Health Assistant",
  description:
    "Describe your symptoms and get guidance on which medical department fits, with verified specialists you can book.",
}

export default async function AssistantPage() {
  const user = await requireUser()

  return (
    <div className="container-page max-w-5xl py-12 sm:py-16">
      <SectionHeading
        eyebrow="AI health assistant"
        title="Describe what you feel, find the right department"
        description="The assistant reads your symptoms, suggests one department and shows verified specialists who are open for booking."
      />

      <div className="mt-8">
        <AssistantChat patientName={user.name} />
      </div>

      <p className="mt-5 flex items-start gap-2 rounded-xl border bg-secondary/40 p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        {AI_DISCLAIMER} It never prescribes medicine and never replaces an examination by a
        registered doctor.
      </p>
    </div>
  )
}
