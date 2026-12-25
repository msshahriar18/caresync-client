export type OperatorAnalytics = {
  totals: {
    totalAppointments: number
    completed: number
    upcoming: number
    cancelled: number
    totalRevenue: number
    patients: number
  }
  monthly: { month: string; appointments: number; revenue: number }[]
  avgRating: number
  ratingCount: number
}

export type AdminAnalytics = {
  totalRevenue: number
  payments: number
  totalUsers: number
  patients: number
  operators: number
  pendingDoctors: number
  totalAppointments: number
  activeAppointments: number
  completedAppointments: number
  topDepartments: { department: string; appointments: number; revenue: number }[]
}

export type PatientAnalytics = {
  total: number
  upcoming: number
  completed: number
  totalSpent: number
}
