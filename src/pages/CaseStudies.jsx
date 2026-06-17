import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal, SlideReveal } from '../components/ui/AnimatedText'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CtaBanner from '../components/sections/CtaBanner'

const caseStudies = [
  {
    id: 'manufacturing-ontario',
    tag: 'Manufacturing',
    location: 'Ontario, Canada',
    title: 'Eliminating Delivery Inconsistency for a Growing Manufacturer',
    challenge: 'A growing manufacturing business in Ontario struggled with inconsistent freight schedules. Carriers were unreliable, communication was poor, and downstream customer delays were becoming a real threat to client relationships.',
    approach: 'Dmitri Truck implemented a structured transportation program with defined pickup windows, consistent driver assignment, and proactive communication at every stage of transit.',
    execution: [
      'Mapped full delivery requirements and production schedule',
      'Built dedicated recurring routes matching production cadence',
      'Established communication checkpoints at pickup, in-transit, and delivery',
      'Created backup contingency protocols for high-priority shipments',
    ],
    results: [
      { metric: '↑', label: 'Delivery Consistency', color: 'red' },
      { metric: '↓', label: 'Operational Disruptions', color: 'red' },
      { metric: '↑', label: 'Customer Confidence', color: 'red' },
    ],
    quote: '"The biggest difference is reliability. We spend less time worrying about transportation and more time growing our business." Jason Patel, Manufacturing Business Owner',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'distribution-toronto',
    tag: 'Distribution',
    location: 'Greater Toronto Area',
    title: 'Scaling Distribution Freight Without Scaling Problems',
    challenge: 'A distribution company in the GTA experienced growing pains as volume increased. Their existing carriers couldn\'t keep up with scheduling demands, and gaps in communication were creating costly receiving delays.',
    approach: 'We built a scalable transportation framework that could grow with their volume while maintaining the communication and reliability standards their clients expected.',
    execution: [
      'Conducted operational audit of existing transportation workflow',
      'Designed multi-stop routing optimized for their distribution network',
      'Implemented volume scaling protocols for peak periods',
      'Established dedicated communication channels with operations team',
    ],
    results: [
      { metric: '↑', label: 'Network Efficiency', color: 'red' },
      { metric: '↓', label: 'Receiving Delays', color: 'red' },
      { metric: '↑', label: 'Scalability', color: 'red' },
    ],
    quote: '"Dmitri Truck has become a dependable part of our supply chain. Their communication and professionalism stand out every time." Michael Thompson, Operations Manager',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'warehousing-brampton',
    tag: 'Warehousing',
    location: 'Brampton, Ontario',
    title: 'Streamlining Warehouse Freight Coordination',
    challenge: 'A warehouse operations team in Brampton was dealing with carriers who consistently missed receiving windows, creating dock congestion and operational inefficiency throughout the facility.',
    approach: 'We integrated our transportation scheduling directly with the warehouse\'s receiving calendar, eliminating window misses and streamlining the inbound/outbound flow.',
    execution: [
      'Integrated pickup/delivery scheduling with warehouse receiving system',
      'Assigned consistent carrier resources to improve dock familiarity',
      'Established real-time ETA communication with dock supervisors',
      'Developed contingency rescheduling protocols',
    ],
    results: [
      { metric: '↑', label: 'Dock Efficiency', color: 'red' },
      { metric: '↓', label: 'Window Misses', color: 'red' },
      { metric: '↑', label: 'Operational Flow', color: 'red' },
    ],
    quote: '"We\'ve worked with multiple carriers over the years. Dmitri Truck has been one of the easiest transportation partners to work with." Robert King, Warehouse Operations Director',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
  },
]

const CS_BG = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80'

export default function CaseStudies() {
  return (
    <>
      <Helmet>
        <title>Case Studies | Dmitri Truck</title>
        <meta name="description" content="Real transportation results for real Canadian businesses. See how Dmitri Truck solves freight and logistics challenges for manufacturers, distributors, and warehousing operations." />
      </Helmet>

      <PageHero
        label="Case Studies"
        title="Results That"
        titleAccent="Speak"
        subtitle="Real challenges. Real solutions. Real results for Canadian businesses."
        image={CS_BG}
      />

      <section className="bg-brand-black">
        {caseStudies.map((cs, i) => (
          <article key={cs.id} className={`border-b border-brand-gray-border ${i % 2 === 1 ? 'bg-brand-gray-dark' : ''}`}>
            <div className="container-xl py-24 md:py-32">
              {/* Tag & Location */}
              <FadeReveal>
                <div className="flex items-center gap-4 mb-10">
                  <span className="bg-brand-red text-white text-xs font-bold px-4 py-2 uppercase tracking-wider">
                    {cs.tag}
                  </span>
                  <span className="text-brand-text-muted text-sm">{cs.location}</span>
                </div>
              </FadeReveal>

              {/* Title */}
              <MaskReveal className="mb-12">
                <h2 className="heading-md text-white max-w-2xl">{cs.title}</h2>
              </MaskReveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Image */}
                <SlideReveal direction={i % 2 === 0 ? 'right' : 'left'}>
                  <div className={`${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <img src={cs.image} alt={cs.title} className="w-full h-full object-cover" loading="lazy" />
                      <div className="absolute inset-0 bg-brand-black/20" />
                    </div>

                    {/* Results */}
                    <div className="grid grid-cols-3 gap-0 border border-brand-gray-border border-t-0">
                      {cs.results.map(result => (
                        <div key={result.label} className="text-center p-6 border-r border-brand-gray-border last:border-r-0 bg-brand-black">
                          <div className="text-3xl font-black text-brand-red mb-1">{result.metric}</div>
                          <div className="text-xs text-brand-text-muted font-medium leading-tight">{result.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SlideReveal>

                {/* Content */}
                <FadeReveal delay={0.2} className={i % 2 === 1 ? 'lg:order-first' : ''}>
                  <div className="space-y-8">
                    <div>
                      <h3 className="label-text text-brand-red mb-3">Challenge</h3>
                      <p className="text-brand-text-secondary leading-relaxed">{cs.challenge}</p>
                    </div>
                    <div className="h-px bg-brand-gray-border" />
                    <div>
                      <h3 className="label-text text-brand-red mb-3">Approach</h3>
                      <p className="text-brand-text-secondary leading-relaxed">{cs.approach}</p>
                    </div>
                    <div className="h-px bg-brand-gray-border" />
                    <div>
                      <h3 className="label-text text-brand-red mb-4">Execution</h3>
                      <ul className="space-y-2">
                        {cs.execution.map(item => (
                          <li key={item} className="flex items-start gap-3 text-brand-text-secondary text-sm">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="2.5" className="mt-0.5 flex-shrink-0">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quote */}
                    <div className="p-6 bg-brand-black border-l-4 border-brand-red">
                      <p className="text-brand-text-secondary text-sm italic leading-relaxed">{cs.quote}</p>
                    </div>
                  </div>
                </FadeReveal>
              </div>
            </div>
          </article>
        ))}
      </section>

      <TestimonialsSection />
      <CtaBanner />
    </>
  )
}
