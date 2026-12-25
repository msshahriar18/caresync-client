import { Skeleton } from "@/components/ui/skeleton"

export default function DoctorDetailsLoading() {
  return (
    <div className="container-page grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <Skeleton className="h-72 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
      <div className="space-y-6">
        <Skeleton className="h-36 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </div>
  )
}
