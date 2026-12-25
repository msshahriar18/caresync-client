import { Skeleton } from "@/components/ui/skeleton"

export default function DoctorsLoading() {
  return (
    <div className="container-page py-10 sm:py-14">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="mt-4 h-10 w-72" />
      <Skeleton className="mt-6 h-36 w-full rounded-2xl" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-64 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
