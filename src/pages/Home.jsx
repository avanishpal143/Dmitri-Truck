import { Helmet } from 'react-helmet-async'
import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import ProblemSection from '../components/sections/ProblemSection'
import AboutSnapshot from '../components/sections/AboutSnapshot'
import ServicesOverview from '../components/sections/ServicesOverview'
import IndustriesSection from '../components/sections/IndustriesSection'
import LogisticsJourney from '../components/sections/LogisticsJourney'
import BenefitsSection from '../components/sections/BenefitsSection'
import CaseStudySection from '../components/sections/CaseStudySection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CtaBanner from '../components/sections/CtaBanner'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Dmitri Truck | Reliable Freight & Transportation Solutions Across Canada</title>
        <meta name="description" content="Dmitri Truck provides dependable freight transportation and logistics solutions across Canada. Safe deliveries, professional drivers, modern fleet management, and reliable trucking services for businesses of all sizes." />
        <link rel="canonical" href="https://dmitritruck.com" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Dmitri Truck",
          "description": "Canadian freight transportation company providing dependable logistics solutions across Canada.",
          "url": "https://dmitritruck.com",
          "telephone": "",
          "email": "info@dmitritruck.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "50 Village Vista Way",
            "addressLocality": "Vaughan",
            "addressRegion": "ON",
            "postalCode": "L6A 3S4",
            "addressCountry": "CA"
          },
          "geo": { "@type": "GeoCoordinates", "latitude": 43.8375, "longitude": -79.4983 },
          "areaServed": { "@type": "Country", "name": "Canada" },
          "serviceType": ["Freight Transportation", "Logistics", "Trucking", "Scheduled Delivery"]
        })}</script>
      </Helmet>

      <Hero />
      <TrustBar />
      <ProblemSection />
      <AboutSnapshot />
      <ServicesOverview />
      <IndustriesSection />
      <LogisticsJourney />
      <BenefitsSection />
      <CaseStudySection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  )
}
