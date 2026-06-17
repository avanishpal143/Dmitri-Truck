import { motion } from 'framer-motion'
import { FadeReveal, MaskReveal, StaggerReveal, staggerItem } from '../ui/AnimatedText'

const testimonials = [
  {
    quote: "Dmitri Truck has become a dependable part of our supply chain. Their communication and professionalism stand out every time.",
    name: 'Michael Thompson',
    title: 'Operations Manager',
    company: 'Vaughan, Ontario',
    initial: 'MT',
  },
  {
    quote: "We needed a carrier we could trust for recurring deliveries. Dmitri Truck consistently delivers on expectations.",
    name: 'Sarah Bennett',
    title: 'Distribution Coordinator',
    company: 'Toronto, Ontario',
    initial: 'SB',
  },
  {
    quote: "The biggest difference is reliability. We spend less time worrying about transportation and more time growing our business.",
    name: 'Jason Patel',
    title: 'Manufacturing Business Owner',
    company: 'Mississauga, Ontario',
    initial: 'JP',
    featured: true,
  },
  {
    quote: "Their team is responsive, organized, and genuinely committed to helping clients succeed.",
    name: 'Amanda Lewis',
    title: 'Logistics Manager',
    company: 'Hamilton, Ontario',
    initial: 'AL',
  },
  {
    quote: "We've worked with multiple carriers over the years. Dmitri Truck has been one of the easiest transportation partners to work with.",
    name: 'Robert King',
    title: 'Warehouse Operations Director',
    company: 'Brampton, Ontario',
    initial: 'RK',
  },
]

function QuoteIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
      <path d="M8 25c0-6.627 3.134-12 8-14.5L18 13c-3 1.5-5 4.5-5 7h5v8H8v-3zm16 0c0-6.627 3.134-12 8-14.5L34 13c-3 1.5-5 4.5-5 7h5v8H24v-3z" fill="#8B0000" opacity="0.4"/>
    </svg>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-brand-black">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <FadeReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="accent-line" />
                <span className="label-text">Client Testimonials</span>
              </div>
            </FadeReveal>
            <MaskReveal>
              <h2 className="heading-lg text-white">
                Trusted by{' '}
                <span className="text-brand-red">Business</span>{' '}
                Leaders
              </h2>
            </MaskReveal>
          </div>
          <FadeReveal delay={0.2}>
            <p className="text-brand-text-secondary max-w-xs text-sm">
              Across Ontario and beyond, real results from real businesses.
            </p>
          </FadeReveal>
        </div>

        {/* Featured testimonial */}
        <FadeReveal className="mb-6">
          <div className="bg-brand-red p-10 md:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <svg viewBox="0 0 200 200" fill="white">
                <path d="M20 100c0-44.18 35.82-80 80-80s80 35.82 80 80-35.82 80-80 80-80-35.82-80-80z"/>
              </svg>
            </div>
            <QuoteIcon />
            <blockquote className="text-white font-bold text-2xl md:text-3xl leading-tight mt-4 mb-8 max-w-3xl">
              "The biggest difference is reliability. We spend less time worrying about transportation 
              and more time growing our business."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 flex items-center justify-center text-white font-black">
                JP
              </div>
              <div>
                <p className="text-white font-bold">Jason Patel</p>
                <p className="text-white/70 text-sm">Manufacturing Business Owner · Mississauga, Ontario</p>
              </div>
            </div>
          </div>
        </FadeReveal>

        {/* Testimonial Grid */}
        <StaggerReveal staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-gray-border">
          {testimonials.filter(t => !t.featured).map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={staggerItem}
              className="bg-brand-gray-dark p-8 hover:bg-brand-gray-mid transition-colors duration-300 group"
            >
              <QuoteIcon />
              <blockquote className="text-brand-text-secondary text-sm leading-relaxed mt-4 mb-6 group-hover:text-white transition-colors duration-300">
                "{testimonial.quote}"
              </blockquote>
              <div className="flex items-center gap-3 border-t border-brand-gray-border pt-6">
                <div className="w-9 h-9 bg-brand-red flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {testimonial.initial}
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{testimonial.name}</p>
                  <p className="text-brand-text-muted text-xs">{testimonial.title}</p>
                  <p className="text-brand-text-muted text-xs">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
