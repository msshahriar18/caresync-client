import type { Metadata } from "next"
import { Stethoscope } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { EmptyState } from "@/components/shared/empty-state"
import { getAdminDoctors } from "@/lib/api/admin"
import { VerificationPanel } from "./_components/verification-panel"

export const metadata: Metadata = { title: "Doctor Verification" }

const STATUS_FILTER = {
  name: "status",
  label: "All statuses",
  options: [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ],
}

type SearchParams = Promise<{ status?: string; search?: string }>

export default async function AdminDoctorsPage({ searchParams }: { searchParams: SearchParams }) {
  const { status, search } = await searchParams

  const query = new URLSearchParams()
  if (status) query.set("status", status)
  if (search) query.set("search", search)

  const doctors = await getAdminDoctors(query.toString())
  const pending = doctors.filter((doctor) => doctor.verificationStatus === "pending").length

  return (
    <div>
      <PageHeader
        title="Doctor verification"
        description="Check licence documents before a doctor becomes visible to patients."
      />

      {pending > 0 ? (
        <p className="mb-5 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
          {pending} {pending === 1 ? "profile is" : "profiles are"} waiting for review.
        </p>
      ) : null}

      <FilterBar
        placeholder="Search by name, BMDC number or clinic"
        selects={[STATUS_FILTER]}
        initial={{ search, status }}
      />

      {doctors.length === 0 ? (
        <EmptyState
          icon={Stethoscope}
          title="No doctor profiles here"
          description="New doctor applications show up as soon as they are submitted for review."
        />
      ) : (
        <div className="grid gap-4">
          {doctors.map((doctor) => (
            <VerificationPanel key={doctor._id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  )
}
