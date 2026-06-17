import { motion } from 'framer-motion'
import { FadeReveal, MaskReveal, StaggerReveal, staggerItem } from '../ui/AnimatedText'

const benefits = [
  {
    title: 'Greater Delivery Reliability',
    desc: 'Consistent, on-time performance your business can plan around.',
    metric: '99%',
    metricLabel: 'On-Time Rate',
  },
  {
    title: 'Improved Supply Chain Consistency',
    desc: 'Eliminate the variability that causes downstream disruptions.',
    metric: '0',
    metricLabel: 'Surprises',
  },
  {
    title: 'Reduced Transportation Stress',
    desc: 'Less time managing freight problems. More time growing your business.',
    metric: '50%',
    metricLabel: 'Less Admin',
  },
  {
    title: 'Better Communication',
    desc: 'Proactive updates before you need to ask. Real visibility throughout.',
    metric: '24/7',
    metricLabel: 'Communication',
  },
  {
    title: 'Stronger Customer Satisfaction',
    desc: 'When your deliveries are reliable, your customers are satisfied.',
    metric: '↑',
    metricLabel: 'Client Retention',
  },
  {
    title: 'Confident Logistics Planning',
    desc: 'Build operational strategy on a transportation partner you trust.',
    metric: '∞',
    metricLabel: 'Scalability',
  },
]

// Comparison table data
const comparison = [
  { feature: 'Communication Style', typical: 'Reactive, on request', dmitri: 'Proactive, ongoing' },
  { feature: 'Problem Solving', typical: 'After issues occur', dmitri: 'Before issues arise' },
  { feature: 'Service Type', typical: 'Transaction-focused', dmitri: 'Relationship-focused' },
  { feature: 'Support', typical: 'Generic service', dmitri: 'Customized to your business' },
  { feature: 'Approach', typical: 'Freight movement only', dmitri: 'Business-focused transportation' },
]

export default function BenefitsSection() {
  return (
    <section className="section-padding bg-brand-gray-dark">
      <div className="container-xl">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">What You Gain</span>
            </div>
          </FadeReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <MaskReveal>
              <h2 className="heading-lg text-white">
                Results Our{' '}
                <span className="text-brand-red">Clients</span>{' '}
                Value
              </h2>
            </MaskReveal>
            <FadeReveal delay={0.2}>
              <p className="text-brand-text-secondary max-w-sm text-sm leading-relaxed">
                Transportation should create confidence, not uncertainty.
              </p>
            </FadeReveal>
          </div>
        </div>

        {/* Benefits Grid */}
        <StaggerReveal staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-gray-border mb-20">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={staggerItem}
              className="bg-brand-gray-dark p-8 md:p-10 group hover:bg-brand-gray-mid transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-1 h-8 bg-brand-red" />
                <div className="text-right">
                  <div className="text-3xl font-black text-brand-red">{benefit.metric}</div>
                  <div className="text-brand-text-muted text-xs font-medium">{benefit.metricLabel}</div>
                </div>
              </div>
              <h3 className="text-white font-bold text-lg mb-3 group-hover:text-brand-red transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </StaggerReveal>

        {/* Comparison Table */}
        <FadeReveal>
          <div className="border border-brand-gray-border">
            <div className="grid grid-cols-3 bg-brand-gray-mid">
              <div className="p-5 text-brand-text-muted text-xs font-semibold uppercase tracking-wider border-r border-brand-gray-border">
                Feature
              </div>
              <div className="p-5 text-brand-text-muted text-xs font-semibold uppercase tracking-wider border-r border-brand-gray-border">
                Typical Carrier
              </div>
              <div className="p-5 text-brand-red text-xs font-semibold uppercase tracking-wider">
                Dmitri Truck
              </div>
            </div>
            {comparison.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 ${i < comparison.length - 1 ? 'border-b border-brand-gray-border' : ''}`}
              >
                <div className="p-5 text-brand-text-secondary text-sm font-medium border-r border-brand-gray-border">
                  {row.feature}
                </div>
                <div className="p-5 text-brand-text-muted text-sm border-r border-brand-gray-border flex items-center gap-2">
                  <span className="w-3 h-3 border border-brand-text-muted rounded-full flex-shrink-0" />
                  {row.typical}
                </div>
                <div className="p-5 text-white text-sm font-medium flex items-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="3" className="flex-shrink-0">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {row.dmitri}
                </div>
              </div>
            ))}
          </div>
        </FadeReveal>
      </div>
    </section>
  )
}
