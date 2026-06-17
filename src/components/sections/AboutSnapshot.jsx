import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FadeReveal, MaskReveal, SlideReveal } from '../ui/AnimatedText'
import CountUp from 'react-countup'

const stats = [
  { value: 500, suffix: '+', label: 'Businesses Served' },
  { value: 99, suffix: '%', label: 'On-Time Rate' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 24, suffix: '/7', label: 'Support Available' },
]

const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80'

export default function AboutSnapshot() {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section className="section-padding bg-brand-gray-dark overflow-hidden">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <SlideReveal direction="right">
            <div className="relative">
              <div className="relative overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
                <img
                  src={ABOUT_IMAGE}
                  alt="Dmitri Truck - Canadian Transportation"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-black/40 to-transparent" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-brand-red p-6 hidden md:block">
                <div className="text-4xl font-black text-white">CA</div>
                <div className="text-white/80 text-xs font-medium tracking-wider mt-1">Coast to Coast</div>
              </div>
              {/* Corner accents */}
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-2 border-l-2 border-brand-red" />
            </div>
          </SlideReveal>

          {/* Right: Content */}
          <div>
            <FadeReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="accent-line" />
                <span className="label-text">About Dmitri Truck</span>
              </div>
            </FadeReveal>

            <MaskReveal>
              <h2 className="heading-lg text-white mb-8">
                Transportation Built on{' '}
                <span className="text-brand-red">Trust</span>
              </h2>
            </MaskReveal>

            <FadeReveal delay={0.2}>
              <p className="text-brand-text-secondary text-lg leading-relaxed mb-6">
                Dmitri Truck is a Canadian trucking and freight transportation company focused on helping 
                businesses move products efficiently across local, regional, and long-haul routes.
              </p>
            </FadeReveal>

            <FadeReveal delay={0.3}>
              <p className="text-brand-text-secondary leading-relaxed mb-10">
                We understand that transportation is more than moving goods from one location to another. 
                It's about protecting timelines, supporting supply chains, and maintaining customer trust. 
                Our team combines practical industry experience with professional logistics coordination 
                to ensure every shipment receives the attention it deserves.
              </p>
            </FadeReveal>

            {/* Values */}
            <FadeReveal delay={0.4}>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {['Reliability', 'Professionalism', 'Communication', 'Partnership'].map((value) => (
                  <div key={value} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full flex-shrink-0" />
                    <span className="text-white font-medium text-sm">{value}</span>
                  </div>
                ))}
              </div>
            </FadeReveal>

            <FadeReveal delay={0.5}>
              <Link to="/about" className="btn-ghost text-brand-red hover:text-brand-red-light">
                Learn Our Story
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </FadeReveal>
          </div>
        </div>

        {/* Stats Row */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-20 border border-brand-gray-border">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`p-8 md:p-10 text-center ${
                i < stats.length - 1 ? 'border-b md:border-b-0 md:border-r border-brand-gray-border' : ''
              } ${i === 1 ? 'border-b md:border-b-0' : ''}`}
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2">
                {statsInView ? (
                  <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                ) : (
                  <span>0{stat.suffix}</span>
                )}
              </div>
              <div className="text-brand-text-muted text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
