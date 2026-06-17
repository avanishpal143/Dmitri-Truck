import { useRef, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FadeReveal, MaskReveal } from '../ui/AnimatedText'

const steps = [
  {
    step: '01',
    title: 'Quote Request',
    desc: 'Tell us about your shipment, delivery schedule, and transportation requirements.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '02',
    title: 'Route Planning',
    desc: 'Our team evaluates the most efficient transportation approach for your specific needs.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '03',
    title: 'Freight Pickup',
    desc: 'Your shipment is collected by our professional team and prepared for safe transportation.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '04',
    title: 'In-Transit Coordination',
    desc: 'We maintain operational visibility and communication with you throughout the entire journey.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
  },
  {
    step: '05',
    title: 'Safe Delivery',
    desc: 'Your freight reaches its destination with professionalism and care. Every time.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
  },
]

export default function LogisticsJourney() {
  return (
    <section className="section-padding bg-brand-black overflow-hidden">
      <div className="container-xl">
        <div className="mb-16 md:mb-24">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">How It Works</span>
            </div>
          </FadeReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <MaskReveal>
              <h2 className="heading-lg text-white">
                Your Freight's{' '}
                <span className="text-brand-red">Journey</span>
              </h2>
            </MaskReveal>
            <FadeReveal delay={0.2}>
              <p className="text-brand-text-secondary max-w-sm text-sm leading-relaxed">
                Every shipment follows a structured process built around reliability, 
                communication, and operational excellence.
              </p>
            </FadeReveal>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-brand-gray-border z-0">
            <motion.div
              className="h-full bg-brand-red origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                className="flex flex-col gap-5"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Step number indicator */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-red flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1 h-px bg-brand-gray-border lg:hidden" />
                </div>

                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3] group">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-brand-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center text-white opacity-50">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                  <p className="text-brand-text-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
