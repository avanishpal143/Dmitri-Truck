import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal } from '../components/ui/AnimatedText'
import CtaBanner from '../components/sections/CtaBanner'

const industries = [
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    headline: 'Production-Ready Freight Coordination',
    desc: 'Manufacturing operations depend on precise delivery timing. A late shipment can halt a production line, delay customer orders, and create expensive downstream consequences. We understand the just-in-time pressures manufacturers face.',
    challenges: ['Production line dependencies', 'Just-in-time delivery requirements', 'Component supply chain coordination', 'Outbound finished goods distribution'],
    solutions: ['Scheduled delivery programs', 'Route consistency', 'Proactive communication', 'Dedicated capacity options'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'distribution',
    title: 'Distribution',
    headline: 'Multi-Point Freight Excellence',
    desc: 'Distribution businesses move high volumes across complex networks. Reliability isn\'t optional. It\'s the business model. We provide the consistent, scalable transportation your distribution operation needs.',
    challenges: ['Multi-stop delivery complexity', 'High-volume freight management', 'Network efficiency', 'Tight delivery windows'],
    solutions: ['Multi-stop routing', 'Volume scheduling', 'Network coordination', 'Flexible capacity'],
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'retail',
    title: 'Retail Supply Chains',
    headline: 'Inventory Replenishment You Can Count On',
    desc: 'Retail operations run on tight inventory cycles. Stockouts cost sales. Overstock costs margin. Our scheduled delivery services help retail supply chains maintain optimal inventory levels.',
    challenges: ['Inventory replenishment timing', 'Seasonal volume spikes', 'Store-level delivery coordination', 'Supply chain visibility'],
    solutions: ['Predictable delivery schedules', 'Flexible volume capacity', 'Coordinated multi-location delivery', 'Communication protocols'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'construction',
    title: 'Construction',
    headline: 'Materials on Site When You Need Them',
    desc: 'Construction projects run on precise schedules. Material delays mean crew downtime and project overruns. We deliver construction materials with the same precision your projects demand.',
    challenges: ['Site-specific delivery requirements', 'Heavy material transportation', 'Time-sensitive schedules', 'Coordination with site operations'],
    solutions: ['Site delivery coordination', 'Heavy freight capability', 'Flexible scheduling', 'Direct communication'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'warehousing',
    title: 'Warehousing Operations',
    headline: 'Dock-to-Dock Coordination',
    desc: 'Warehousing businesses require freight partners who understand dock schedules, receiving windows, and operational flow. We coordinate transportation around your warehouse operations.',
    challenges: ['Receiving window management', 'Dock scheduling coordination', 'Inbound/outbound flow', 'Carrier consistency'],
    solutions: ['Dock-to-dock scheduling', 'Receiving window adherence', 'Consistent carrier assignment', 'Operational integration'],
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    headline: 'Fulfillment Freight Built for Speed',
    desc: 'E-commerce businesses live and die by delivery speed and reliability. Customer expectations are high. We move your fulfillment freight with the urgency digital commerce demands.',
    challenges: ['Fast-turnaround requirements', 'Volume fluctuations', 'Fulfillment center coordination', 'Customer delivery expectations'],
    solutions: ['Priority freight handling', 'Scalable capacity', 'Fulfillment integration', 'Responsive scheduling'],
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'industrial',
    title: 'Industrial Supply',
    headline: 'Specialized Freight for Industrial Operations',
    desc: 'Industrial suppliers move equipment, components, and materials that require careful handling and precise coordination. We have the capability and expertise to transport what industrial businesses need.',
    challenges: ['Specialized freight handling', 'Heavy equipment coordination', 'Safety compliance', 'Industrial delivery sites'],
    solutions: ['Specialized equipment options', 'Safety-first operations', 'Industrial site coordination', 'Compliance protocols'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  },
]

const IND_BG = 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=2000&q=80'

export default function Industries() {
  const [activeIndustry, setActiveIndustry] = useState(industries[0])

  return (
    <>
      <Helmet>
        <title>Industries We Serve | Dmitri Truck</title>
        <meta name="description" content="Dmitri Truck serves manufacturers, distributors, retailers, construction companies, warehousing operations, e-commerce businesses, and industrial suppliers across Canada." />
      </Helmet>

      <PageHero
        label="Industries"
        title="Built for"
        titleAccent="Business"
        subtitle="Specialized transportation solutions for the industries that keep Canada moving."
        image={IND_BG}
      />

      <section className="section-padding bg-brand-black">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-brand-gray-border">
            {/* Industry selector */}
            <div className="border-r border-brand-gray-border">
              {industries.map((ind, i) => (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustry(ind)}
                  className={`w-full text-left p-6 flex items-center justify-between gap-4 transition-all duration-200
                    ${i < industries.length - 1 ? 'border-b border-brand-gray-border' : ''}
                    ${activeIndustry.id === ind.id ? 'bg-brand-red' : 'hover:bg-brand-gray-dark'}
                  `}
                >
                  <span className={`font-bold text-base ${activeIndustry.id === ind.id ? 'text-white' : 'text-brand-text-secondary'}`}>
                    {ind.title}
                  </span>
                  <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke={activeIndustry.id === ind.id ? 'white' : '#555'}
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              ))}
            </div>

            {/* Industry detail */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-2 flex flex-col"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img src={activeIndustry.image} alt={activeIndustry.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-brand-black/40" />
                </div>
                <div className="p-8 md:p-10 flex-1 bg-brand-gray-dark">
                  <h2 className="text-white font-black text-2xl md:text-3xl mb-3">{activeIndustry.headline}</h2>
                  <p className="text-brand-text-secondary leading-relaxed mb-8">{activeIndustry.desc}</p>

                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="label-text mb-4 text-brand-red">Challenges We Solve</h4>
                      <ul className="space-y-2">
                        {activeIndustry.challenges.map(c => (
                          <li key={c} className="flex items-start gap-2 text-brand-text-secondary text-sm">
                            <span className="w-1.5 h-1.5 bg-brand-red rounded-full mt-2 flex-shrink-0" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="label-text mb-4 text-brand-red">What We Provide</h4>
                      <ul className="space-y-2">
                        {activeIndustry.solutions.map(s => (
                          <li key={s} className="flex items-start gap-2 text-brand-text-secondary text-sm">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="2.5" className="mt-1 flex-shrink-0">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link to="/contact" className="btn-primary text-xs py-3">
                    Discuss Your Requirements
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
