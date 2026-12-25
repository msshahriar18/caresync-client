import { cn } from "@/lib/utils"

const STYLES: Record<string, string> = {
  pending: "bg-warning/15 text-[#8a5800] border-warning/30 dark:text-warning",
  confirmed: "bg-primary/12 text-primary border-primary/25",
  approved: "bg-success/12 text-success border-success/25",
  "in-progress": "bg-info/12 text-info border-info/25",
  completed: "bg-success/12 text-success border-success/25",
  paid: "bg-success/12 text-success border-success/25",
  active: "bg-success/12 text-success border-success/25",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20",
  blocked: "bg-destructive/10 text-destructive border-destructive/20",
  suspended: "bg-destructive/10 text-destructive border-destructive/20",
  unpaid: "bg-warning/15 text-[#8a5800] border-warning/30 dark:text-warning",
  cancelled: "bg-muted text-muted-foreground border-border",
  open: "bg-primary/10 text-primary border-primary/20",
  booked: "bg-success/12 text-success border-success/25",
  held: "bg-warning/15 text-[#8a5800] border-warning/30 dark:text-warning",
}

const LABELS: Record<string, string> = {
  "in-progress": "In progress",
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
        STYLES[status] ?? "bg-muted text-muted-foreground",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {LABELS[status] ?? status}
    </span>
  )
}
