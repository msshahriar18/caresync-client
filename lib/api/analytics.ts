import "server-only"
import { authFetch } from "@/lib/core/server"
import type { AdminAnalytics, OperatorAnalytics, PatientAnalytics } from "@/lib/types/analytics"

export const getOperatorAnalytics = () => authFetch<OperatorAnalytics>("/api/analytics/operator")

export const getAdminAnalytics = () => authFetch<AdminAnalytics>("/api/analytics/admin")

export const getPatientAnalytics = () => authFetch<PatientAnalytics>("/api/analytics/patient")
