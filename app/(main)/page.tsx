import { Hero } from "@/components/home/hero"
import { FeaturedDoctors } from "@/components/home/featured-doctors"
import { DepartmentsSection } from "@/components/home/departments-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { TrustMetrics } from "@/components/home/trust-metrics"
import { Testimonials } from "@/components/home/testimonials"
import { AssistantCta } from "@/components/home/assistant-cta"
import { getDepartments, getFeaturedDoctors } from "@/lib/api/doctors"

export default async function HomePage() {
  const [doctors, departments] = await Promise.all([getFeaturedDoctors(), getDepartments()])

  return (
    <>
      <Hero />
      <FeaturedDoctors doctors={doctors} />
      <DepartmentsSection departments={departments} />
      <HowItWorks />
      <TrustMetrics />
      <Testimonials />
      <AssistantCta />
    </>
  )
}
