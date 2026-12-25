// fixed locale so server and browser render the same text

export const formatMoney = (amount: number, currency = "BDT") =>
  `${currency === "BDT" ? "৳" : ""}${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount)}`

export const formatDate = (value: string | Date) =>
  new Date(typeof value === "string" && value.length === 10 ? `${value}T00:00:00Z` : value)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })

export const formatDateTime = (value: string | Date) =>
  new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })

// "14:30" becomes "2:30 PM"
export const formatTime = (value: string) => {
  const [hour, minute] = value.split(":").map(Number)
  const suffix = hour >= 12 ? "PM" : "AM"
  const display = hour % 12 === 0 ? 12 : hour % 12
  return `${display}:${String(minute).padStart(2, "0")} ${suffix}`
}

export const formatTimeRange = (start: string, end: string) =>
  `${formatTime(start)} - ${formatTime(end)}`

export const formatMonth = (value: string) =>
  new Date(`${value}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  })

export const relativeDay = (date: string) => {
  const todayValue = new Date().toISOString().slice(0, 10)
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  if (date === todayValue) return "Today"
  if (date === tomorrow) return "Tomorrow"
  return formatDate(date)
}

export const modeLabel = (mode: string) => (mode === "online" ? "Online" : "In-Person")
