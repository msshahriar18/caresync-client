import type { Metadata } from "next"
import { SearchX } from "lucide-react"

import { DoctorCard } from "@/components/doctors/doctor-card"
import { EmptyState } from "@/components/shared/empty-state"
import { Pagination } from "@/components/shared/pagination"
import { getDepartments, getDoctors } from "@/lib/api/doctors"
import { DoctorFilters } from "./_components/doctor-filters"

export const metadata: Metadata = {
  title: "Find Specialists",
  description:
    "Search verified doctors in Bangladesh by department, city and consultation fee, then book a real slot.",
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>

const single = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? ""

export default async function DoctorsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams

  const filters = {
    search: single(params.search),
    department: single(params.department),
    city: single(params.city),
    minFee: single(params.minFee),
    maxFee: single(params.maxFee),
    sort: single(params.sort),
  }
  const page = Math.max(Number(single(params.page)) || 1, 1)

  const query = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value) query.set(key, value)
  })
  query.set("page", String(page))
  query.set("limit", "9")

  const [{ doctors, total, totalPages }, departments] = await Promise.all([
    getDoctors(query.toString()),
    getDepartments(),
  ])

  const makeHref = (nextPage: number) => {
    const next = new URLSearchParams(query)
    next.delete("limit")
    next.set("page", String(nextPage))
    return `/doctors?${next}`
  }

  return (
    <div className="container-page py-10 sm:py-14">
      <header className="mb-6">
        <p className="eyebrow">Find specialists</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
          {filters.department || "All medical specialists"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {total} verified {total === 1 ? "doctor" : "doctors"} ready to see you
          {filters.city ? ` in ${filters.city}` : ""}.
        </p>
      </header>

      <DoctorFilters departments={departments} initial={filters} />

      {doctors.length === 0 ? (
        <EmptyState
          className="mt-8"
          icon={SearchX}
          title="No specialists matched your search"
          description="Try a different department, widen the fee range or clear the city filter."
        />
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
    </div>
  )
}
