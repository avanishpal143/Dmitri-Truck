import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal, SlideReveal } from '../components/ui/AnimatedText'
import CtaBanner from '../components/sections/CtaBanner'

const services = [
  {
    number: '01',
    title: 'Freight Transportation',
    desc: 'Safe and efficient transportation of commercial freight across Canada. Our professional drivers and modern fleet ensure your cargo arrives safely, on schedule, every time.',
    details: ['Cross-Canada coverage', 'Commercial freight handling', 'Safety-certified operations', 'Real-time coordination'],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '02',
    title: 'Scheduled Delivery Services',
    desc: 'Consistent transportation support for businesses with recurring shipping requirements. Build your operational rhythms around a carrier you can rely on.',
    details: ['Recurring route management', 'Predictable delivery windows', 'Supply chain integration', 'Volume scheduling'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '03',
    title: 'Regional Trucking',
    desc: 'Flexible regional route coverage supporting businesses operating across provincial markets and distribution networks.',
    details: ['Ontario & beyond', 'Multi-stop routing', 'Distribution support', 'Regional compliance'],
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '04',
    title: 'Long-Haul Trucking',
    desc: 'Interprovincial long-haul freight transportation across Canada\'s major corridors. Distance doesn\'t compromise our standards.',
    details: ['Cross-provincial routes', 'Major highway corridors', 'Driver welfare focus', 'Cargo security'],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '05',
    title: 'Business Logistics Support',
    desc: 'Transportation planning designed to improve delivery efficiency and reduce operational friction. Beyond moving freight, we help your business flow.',
    details: ['Route optimization', 'Schedule coordination', 'Efficiency analysis', 'Operational planning'],
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    number: '06',
    title: 'Dedicated Freight Solutions',
    desc: 'Custom transportation arrangements for organizations with ongoing, high-volume shipping needs. Exclusive capacity, priority scheduling.',
    details: ['Dedicated equipment', 'Custom programs', 'Priority scheduling', 'Long-term agreements'],
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
  },
]

const SERVICES_BG = 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=80'

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Transportation Services | Dmitri Truck</title>
        <meta name="description" content="Freight transportation, scheduled delivery, regional and long-haul trucking, business logistics support, and dedicated freight solutions across Canada." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "provider": { "@type": "Organization", "name": "Dmitri Truck" },
          "serviceType": "Freight Transportation",
          "areaServed": "Canada",
          "description": "Commercial freight transportation and logistics solutions across Canada."
        })}</script>
      </Helmet>

      <PageHero
        label="What We Offer"
        title="Transportation"
        titleAccent="Services"
        subtitle="Comprehensive freight solutions built for businesses that demand reliability and results."
        image={SERVICES_BG}
      />

      <section className="bg-brand-black">
        {services.map((service, i) => (
          <div key={service.number} className={`border-b border-brand-gray-border ${i % 2 === 0 ? 'bg-brand-black' : 'bg-brand-gray-dark'}`}>
            <div className="container-xl py-20 md:py-28">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center ${
                i % 2 === 1 ? 'lg:direction-rtl' : ''
              }`}>
                {/* Image */}
                <SlideReveal direction={i % 2 === 0 ? 'right' : 'left'}>
                  <div className="relative overflow-hidden aspect-[16/10] group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-brand-black/20" />
                    <div className="absolute top-6 left-6 bg-brand-red text-white text-xs font-bold px-4 py-2">
                      {service.number}
                    </div>
                  </div>
                </SlideReveal>

                {/* Content */}
                <div className={i % 2 === 1 ? 'lg:order-first' : ''}>
                  <FadeReveal>
                    <span className="label-text mb-4 block">Service {service.number}</span>
                  </FadeReveal>
                  <MaskReveal>
                    <h2 className="heading-md text-white mb-6">{service.title}</h2>
                  </MaskReveal>
                  <FadeReveal delay={0.2}>
                    <p className="text-brand-text-secondary leading-relaxed mb-8 text-lg">
                      {service.desc}
                    </p>
                  </FadeReveal>
                  <FadeReveal delay={0.3}>
                    <ul className="space-y-3 mb-10">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-3 text-brand-text-secondary text-sm">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </FadeReveal>
                  <FadeReveal delay={0.4}>
                    <Link to="/contact" className="btn-primary text-xs py-3">
                      Request This Service
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
                  </FadeReveal>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CtaBanner />
    </>
  )
}
