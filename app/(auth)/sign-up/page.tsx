import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getSession } from "@/lib/core/server"
import { SignUpForm } from "./_components/sign-up-form"

export const metadata: Metadata = { title: "Create Account" }

// the page redirects a signed in visitor, so it is never a static page
export const dynamic = "force-dynamic"

export default async function SignUpPage() {
  const session = await getSession()
  if (session?.user) redirect("/dashboard")

  return <SignUpForm />
}
