import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FadeReveal, MaskReveal, StaggerReveal, staggerItem } from '../ui/AnimatedText'

const problems = [
  {
    number: '01',
    title: 'Missed Deadlines',
    desc: 'Every delayed shipment creates a ripple effect across your entire supply chain.',
    impact: 'Customer satisfaction drops with every late delivery.',
  },
  {
    number: '02',
    title: 'Poor Communication',
    desc: 'Not knowing where your freight is creates uncertainty and operational stress.',
    impact: 'Your team spends hours chasing updates instead of growing the business.',
  },
  {
    number: '03',
    title: 'Unreliable Carriers',
    desc: 'Inconsistent performance forces you to build expensive buffer inventory.',
    impact: 'Operational costs increase while your competitive edge erodes.',
  },
  {
    number: '04',
    title: 'Supply Chain Disruption',
    desc: 'A single transportation failure can halt production lines and distribution.',
    impact: 'The downstream consequences compound quickly and are hard to recover from.',
  },
]

const SPLIT_IMAGE = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80'

export default function ProblemSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-padding bg-brand-black" ref={ref}>
      <div className="container-xl">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">The Problem</span>
            </div>
          </FadeReveal>
          <MaskReveal>
            <h2 className="heading-lg text-white max-w-3xl">
              The Cost of{' '}
              <span className="text-brand-red">Unreliable</span>{' '}
              Transportation
            </h2>
          </MaskReveal>
          <FadeReveal delay={0.2}>
            <p className="text-brand-text-secondary text-lg mt-6 max-w-2xl">
              For growing businesses, transportation isn't simply a service provider, it's a critical business partner.
              Every failed delivery is a failed promise.
            </p>
          </FadeReveal>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Problem Cards */}
          <StaggerReveal staggerDelay={0.12}>
            <div className="space-y-0">
              {problems.map((problem, i) => (
                <motion.div
                  key={problem.number}
                  variants={staggerItem}
                  className={`py-8 ${i < problems.length - 1 ? 'border-b border-brand-gray-border' : ''}`}
                >
                  <div className="flex gap-6 items-start">
                    <span className="text-brand-red font-mono text-sm font-semibold flex-shrink-0 mt-1">
                      {problem.number}
                    </span>
                    <div>
                      <h3 className="text-white font-bold text-xl mb-2">{problem.title}</h3>
                      <p className="text-brand-text-secondary text-sm leading-relaxed mb-3">
                        {problem.desc}
                      </p>
                      <p className="text-brand-text-muted text-sm italic border-l-2 border-brand-red pl-4">
                        {problem.impact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </StaggerReveal>

          {/* Right: Visual + Solution Statement */}
          <div className="sticky top-28">
            <FadeReveal delay={0.3}>
              <div className="relative">
                {/* Main Image */}
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    src={SPLIT_IMAGE}
                    alt="Freight transportation"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
                  {/* Overlay text */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="accent-line mb-4" />
                    <p className="text-white font-black text-2xl leading-tight">
                      Deliver freight the way business owners expect it to be delivered.
                    </p>
                    <p className="text-brand-red font-semibold mt-3 text-sm tracking-wider uppercase">
                      Safely. Professionally. On time.
                    </p>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute -top-4 -right-4 w-16 h-16 border-t-2 border-r-2 border-brand-red" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-2 border-l-2 border-brand-red" />
              </div>
            </FadeReveal>

            {/* Solution tagline */}
            <FadeReveal delay={0.5}>
              <div className="mt-10 p-8 bg-brand-gray-dark border border-brand-gray-border">
                <p className="label-text mb-3">The Dmitri Truck Difference</p>
                <p className="text-white font-bold text-xl">
                  We treat transportation as a partnership, not a transaction.
                </p>
              </div>
            </FadeReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
