import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const CTA_BG = 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=2000&q=80'

export default function CtaBanner() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref} className="relative py-32 md:py-44 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${CTA_BG})` }}
      />
      <div className="absolute inset-0 bg-brand-black/85" />
      <div className="noise-overlay" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />

      {/* Content */}
      <div className="relative z-10 container-xl">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label-text mb-6"
          >
            Looking For A Transportation Partner, Not Just Another Truck?
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="heading-lg text-white mb-6"
          >
            Freight Delayed Is{' '}
            <span className="text-brand-red">Opportunity</span>{' '}
            Delayed
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-brand-text-secondary text-lg mb-10 max-w-xl"
          >
            Partner with a transportation company that understands how important 
            reliability is to your business. Reliable deliveries begin with reliable planning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/contact" className="btn-primary">
              Request Your Freight Quote
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/process" className="btn-secondary">
              Our Process
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-brand-text-muted text-sm mt-6 italic"
          >
            Fast response. Reliable service. No unnecessary complications.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
