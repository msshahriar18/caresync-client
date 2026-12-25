import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

export function RatingStars({
  rating,
  count,
  className,
}: {
  rating: number
  count?: number
  className?: string
}) {
  const rounded = Math.round(rating)

  return (
    <span className={cn("flex items-center gap-1 text-xs", className)}>
      <span className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "size-3.5",
              star <= rounded ? "fill-warning text-warning" : "text-muted-foreground/40"
            )}
          />
        ))}
      </span>
      <span className="font-medium">{rating ? rating.toFixed(1) : "New"}</span>
      {count !== undefined && count > 0 ? (
        <span className="text-muted-foreground">({count})</span>
      ) : null}
      <span className="sr-only">
        {rating ? `Rated ${rating.toFixed(1)} out of 5` : "Not rated yet"}
      </span>
    </span>
  )
}
