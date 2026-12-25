import type { Metadata } from "next"
import { BadgeCheck, Clock, XCircle } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { getDepartments, getMyDoctorProfile } from "@/lib/api/doctors"
import { getCurrentUser } from "@/lib/core/server"
import { DoctorProfileForm } from "./_components/doctor-profile-form"

export const metadata: Metadata = { title: "Doctor Profile" }

const BANNERS = {
  pending: {
    icon: Clock,
    tone: "border-warning/40 bg-warning/10",
    title: "Your profile is under review",
    text: "An admin is checking your licence documents. Your profile stays hidden and you cannot publish slots until it is approved.",
  },
  approved: {
    icon: BadgeCheck,
    tone: "border-success/40 bg-success/10",
    title: "Your profile is live",
    text: "Patients can find you in search and book your published slots. Editing the profile keeps you approved.",
  },
  rejected: {
    icon: XCircle,
    tone: "border-destructive/40 bg-destructive/10",
    title: "Your profile was rejected",
    text: "Please check that the BMDC number matches the uploaded certificate, then submit again for review.",
  },
}

export default async function DoctorProfilePage() {
  const [profile, departments, user] = await Promise.all([
    getMyDoctorProfile(),
    getDepartments(),
    getCurrentUser(),
  ])

  const banner = profile ? BANNERS[profile.verificationStatus] : null

  return (
    <div>
      <PageHeader
        title="Doctor profile"
        description="This is what patients see when they open your profile."
      />

      {banner ? (
        <div className={`mb-6 flex gap-3 rounded-2xl border p-5 ${banner.tone}`}>
          <banner.icon className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{banner.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{banner.text}</p>
          </div>
        </div>
      ) : (
        <div className="mb-6 rounded-2xl border border-primary/30 bg-primary/5 p-5">
          <p className="font-semibold">Finish your profile to start taking patients</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill in your degrees, chamber and licence documents. An admin usually reviews new
            doctors within one working day.
          </p>
        </div>
      )}

      <DoctorProfileForm
        profile={profile}
        departments={departments}
        doctorName={user?.name || ""}
      />
    </div>
  )
}
