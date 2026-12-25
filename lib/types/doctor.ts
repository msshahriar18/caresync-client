export type VerificationStatus = "pending" | "approved" | "rejected"

export type Doctor = {
  _id: string
  name: string
  department: string
  specialization: string
  degrees: string
  bmdcNumber?: string
  experienceYears: number
  consultationFee: number
  clinicName: string
  city: string
  address?: string
  about?: string
  isVerified: boolean
  avgRating: number
  ratingCount: number
  image?: string | null
  createdAt?: string
}

// what the operator and the admin see, with the review fields included
export type DoctorProfile = Doctor & {
  userId: string
  licenseDocs: string[]
  verificationStatus: VerificationStatus
  isSuspended: boolean
  email?: string
  reviewedAt?: string | null
  updatedAt?: string
}

export type DoctorListResponse = {
  doctors: Doctor[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export type Department = {
  _id: string
  name: string
  description: string
  icon: string
  doctorCount: number
}

export type DoctorReview = {
  _id: string
  rating: number
  comment: string
  createdAt: string
  patient?: { name: string; image?: string | null }
}
