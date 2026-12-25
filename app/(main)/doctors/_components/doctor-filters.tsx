"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Loader2, MapPin, RotateCcw, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SORT_OPTIONS } from "@/lib/constants"
import type { Department } from "@/lib/types/doctor"

const ALL = "all"

export type DoctorFilterValues = {
  search: string
  department: string
  city: string
  minFee: string
  maxFee: string
  sort: string
}

export function DoctorFilters({
  departments,
  initial,
}: {
  departments: Department[]
  initial: DoctorFilterValues
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [values, setValues] = useState(initial)

  const apply = (next: DoctorFilterValues) => {
    const params = new URLSearchParams()
    Object.entries(next).forEach(([key, value]) => {
      if (value.trim() && value !== ALL && value !== "recommended") params.set(key, value.trim())
    })
    startTransition(() => router.push(params.size ? `/doctors?${params}` : "/doctors"))
  }

  const reset = () => {
    const cleared = { search: "", department: "", city: "", minFee: "", maxFee: "", sort: "" }
    setValues(cleared)
    apply(cleared)
  }

  const departmentItems = [
    { value: ALL, label: "All departments" },
    ...departments.map((item) => ({ value: item.name, label: item.name })),
  ]

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        apply(values)
      }}
      className="rounded-2xl border bg-card p-4 shadow-xs"
    >
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={values.search}
            onChange={(event) => setValues({ ...values, search: event.target.value })}
            placeholder="Doctor name, specialty or hospital"
            aria-label="Search specialists"
            className="h-11 pl-9"
          />
        </div>

        <Select
          value={values.department || ALL}
          items={departmentItems}
          onValueChange={(value) => {
            const next = {
              ...values,
              department: String(value) === ALL ? "" : String(value),
            }
            setValues(next)
            apply(next)
          }}
        >
          <SelectTrigger className="h-11 w-full" aria-label="Department">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {departmentItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative">
          <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={values.city}
            onChange={(event) => setValues({ ...values, city: event.target.value })}
            placeholder="City"
            aria-label="City"
            className="h-11 pl-9"
          />
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_auto_auto]">
        <Input
          type="number"
          min={0}
          value={values.minFee}
          onChange={(event) => setValues({ ...values, minFee: event.target.value })}
          placeholder="Min fee"
          aria-label="Minimum fee"
          className="h-11"
        />
        <Input
          type="number"
          min={0}
          value={values.maxFee}
          onChange={(event) => setValues({ ...values, maxFee: event.target.value })}
          placeholder="Max fee"
          aria-label="Maximum fee"
          className="h-11"
        />

        <Select
          value={values.sort || "recommended"}
          items={SORT_OPTIONS}
          onValueChange={(value) => {
            const next = { ...values, sort: String(value) }
            setValues(next)
            apply(next)
          }}
        >
          <SelectTrigger className="h-11 w-full" aria-label="Sort by">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button type="submit" className="h-11 px-6" disabled={isPending}>
          {isPending ? <Loader2 className="animate-spin" /> : <Search />} Search
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-11 px-4"
          onClick={reset}
          aria-label="Clear filters"
        >
          <RotateCcw className="size-4" /> Clear
        </Button>
      </div>
    </form>
  )
}
