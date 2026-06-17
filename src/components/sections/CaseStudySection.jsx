import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FadeReveal, MaskReveal, SlideReveal } from '../ui/AnimatedText'

const CASE_IMAGE = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'

export default function CaseStudySection() {
  return (
    <section className="section-padding bg-brand-gray-dark overflow-hidden">
      <div className="container-xl">
        <div className="mb-16">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">Case Study</span>
            </div>
          </FadeReveal>
          <MaskReveal>
            <h2 className="heading-lg text-white">
              Results That{' '}
              <span className="text-brand-red">Speak</span>
            </h2>
          </MaskReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-brand-gray-border">
          {/* Image */}
          <SlideReveal direction="right">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] overflow-hidden">
              <img
                src={CASE_IMAGE}
                alt="Manufacturing case study"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-black/20 to-brand-black/60 lg:bg-gradient-to-l" />
              <div className="absolute bottom-8 left-8">
                <span className="bg-brand-red text-white text-xs font-semibold px-4 py-2 uppercase tracking-wider">
                  Manufacturing
                </span>
              </div>
            </div>
          </SlideReveal>

          {/* Content */}
          <FadeReveal delay={0.2}>
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <div className="mb-8">
                <h3 className="text-white font-black text-2xl md:text-3xl mb-2">
                  Manufacturing Company
                </h3>
                <p className="text-brand-text-muted text-sm">Ontario, Canada</p>
              </div>

              {/* Challenge / Result */}
              <div className="space-y-6 mb-10">
                <div>
                  <p className="label-text mb-2 text-brand-red">Challenge</p>
                  <p className="text-brand-text-secondary text-sm leading-relaxed">
                    A growing manufacturing business struggled with inconsistent freight schedules 
                    that created delays for customers and disrupted production timelines.
                  </p>
                </div>
                <div className="w-full h-px bg-brand-gray-border" />
                <div>
                  <p className="label-text mb-2 text-brand-red">Approach</p>
                  <p className="text-brand-text-secondary text-sm leading-relaxed">
                    Implemented structured transportation planning and recurring shipment 
                    coordination tailored to their production cycle.
                  </p>
                </div>
                <div className="w-full h-px bg-brand-gray-border" />
                <div>
                  <p className="label-text mb-2 text-brand-red">Result</p>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {[
                      { value: '↑', label: 'Better Scheduling' },
                      { value: '↓', label: 'Fewer Disruptions' },
                      { value: '↑', label: 'Customer Confidence' },
                    ].map((result) => (
                      <div key={result.label} className="text-center p-4 bg-brand-black border border-brand-gray-border">
                        <div className="text-3xl font-black text-brand-red mb-1">{result.value}</div>
                        <div className="text-xs text-brand-text-muted font-medium">{result.label}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-brand-text-secondary text-sm leading-relaxed mt-4">
                    Delivery consistency improved significantly while reducing operational uncertainty 
                    and strengthening customer confidence.
                  </p>
                </div>
              </div>

              <Link to="/case-studies" className="btn-ghost text-brand-red">
                View All Case Studies
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  )
}
