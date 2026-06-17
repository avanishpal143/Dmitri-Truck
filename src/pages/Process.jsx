import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal } from '../components/ui/AnimatedText'
import CtaBanner from '../components/sections/CtaBanner'

const steps = [
  {
    number: '01',
    title: 'Request a Quote',
    subtitle: 'Tell us about your freight',
    desc: 'Share your shipment details, delivery schedule, route requirements, and any special considerations. We gather the full picture before making any commitments.',
    points: ['Shipment type and volume', 'Pickup and delivery locations', 'Timeline and frequency', 'Special requirements'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
  },
  {
    number: '02',
    title: 'Route & Logistics Planning',
    subtitle: 'We build your transportation plan',
    desc: 'Our team evaluates the most efficient transportation approach, analyzing routes, scheduling windows, resource allocation, and contingency planning before wheels turn.',
    points: ['Route optimization analysis', 'Schedule building', 'Resource allocation', 'Contingency planning'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    number: '03',
    title: 'Freight Pickup',
    subtitle: 'Professional collection and preparation',
    desc: 'Your shipment is collected by our professional team and prepared for safe transportation. Every load is secured, documented, and dispatched on schedule.',
    points: ['On-time pickup execution', 'Professional cargo securing', 'Documentation completion', 'Dispatch confirmation'],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
  },
  {
    number: '04',
    title: 'In-Transit Coordination',
    subtitle: 'Visibility throughout the journey',
    desc: 'We maintain operational visibility and proactive communication throughout the entire journey. You know where your freight is without having to ask.',
    points: ['Operational monitoring', 'Proactive status updates', 'Issue resolution', 'ETA management'],
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
  },
  {
    number: '05',
    title: 'Safe Delivery',
    subtitle: 'Completion with care',
    desc: 'Your freight reaches its destination with professionalism and care. Delivery confirmation, documentation, and follow-up, every time.',
    points: ['On-time delivery execution', 'Professional handoff', 'Delivery documentation', 'Client confirmation'],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
  },
]

// Extract into a component so hooks are called at component level, not inside map()
function ProcessStep({ step, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const isEven = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`border-b border-brand-gray-border ${!isEven ? 'bg-brand-gray-dark' : ''}`}
    >
      <div className="container-xl py-20 md:py-28">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center`}>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className={!isEven ? 'lg:order-last' : ''}
          >
            <div className="relative overflow-hidden aspect-[16/10] group">
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-black/20" />
              <div className="absolute top-0 left-0 bg-brand-red text-white text-4xl font-black px-6 py-4 leading-none">
                {step.number}
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={!isEven ? 'lg:order-first' : ''}
          >
            <p className="label-text mb-3 text-brand-red">{step.subtitle}</p>
            <h2 className="heading-md text-white mb-6">{step.title}</h2>
            <p className="text-brand-text-secondary leading-relaxed mb-8 text-lg">
              {step.desc}
            </p>
            <ul className="space-y-3">
              {step.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-brand-text-secondary text-sm">
                  <svg
                    width="14" height="14" viewBox="0 0 24 24"
                    fill="none" stroke="#8B0000" strokeWidth="2.5"
                  >
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

const PROCESS_BG = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80'

export default function Process() {
  return (
    <>
      <Helmet>
        <title>Our Process | Dmitri Truck</title>
        <meta
          name="description"
          content="From quote request to safe delivery, learn how Dmitri Truck's 5-step transportation process delivers reliability and peace of mind."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'Dmitri Truck Freight Transportation Process',
            step: steps.map((s) => ({
              '@type': 'HowToStep',
              name: s.title,
              text: s.desc,
            })),
          })}
        </script>
      </Helmet>

      <PageHero
        label="How We Work"
        title="Our"
        titleAccent="Process"
        subtitle="Every shipment follows a structured process built around reliability, communication, and operational excellence."
        image={PROCESS_BG}
      />

      {/* Philosophy banner */}
      <section className="bg-brand-red">
        <div className="container-xl py-10">
          <FadeReveal>
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
              <p className="text-white/70 text-sm font-semibold uppercase tracking-widest flex-shrink-0">
                Our Approach
              </p>
              <div className="w-px h-12 bg-white/20 hidden md:block" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1 text-center md:text-left">
                <p className="text-white font-bold">
                  Before a shipment moves,
                  <br />
                  <span className="text-white/70 font-normal">we focus on planning.</span>
                </p>
                <p className="text-white font-bold">
                  Before a deadline arrives,
                  <br />
                  <span className="text-white/70 font-normal">we focus on communication.</span>
                </p>
                <p className="text-white font-bold">
                  Before a problem grows,
                  <br />
                  <span className="text-white/70 font-normal">we focus on solutions.</span>
                </p>
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* Steps - each rendered as its own component to comply with rules of hooks */}
      <section className="bg-brand-black">
        {steps.map((step, i) => (
          <ProcessStep key={step.number} step={step} index={i} />
        ))}
      </section>

      {/* Closing statement */}
      <section className="section-padding bg-brand-gray-dark">
        <div className="container-xl text-center max-w-3xl mx-auto">
          <FadeReveal>
            <span className="label-text block mb-6">The Result</span>
          </FadeReveal>
          <MaskReveal>
            <h2 className="heading-md text-white mb-8">
              Because great transportation isn't reactive. It's{' '}
              <span className="text-brand-red">proactive.</span>
            </h2>
          </MaskReveal>
          <FadeReveal delay={0.2}>
            <p className="text-brand-text-secondary leading-relaxed mb-10">
              Every step in our process is designed to prevent problems before they occur,
              communicate proactively before questions arise, and deliver results before
              your customers need to follow up.
            </p>
            <Link to="/contact" className="btn-primary">
              Start With A Quote
              <svg
                width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </FadeReveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
