import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FadeReveal, MaskReveal, StaggerReveal, staggerItem } from '../ui/AnimatedText'

const industries = [
  {
    title: 'Manufacturing',
    desc: 'Just-in-time delivery solutions for production facilities.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Distribution',
    desc: 'Multi-stop routing and high-volume freight coordination.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Retail Supply Chains',
    desc: 'Inventory replenishment with predictable scheduling.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Construction',
    desc: 'Heavy materials and time-sensitive site deliveries.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Warehousing',
    desc: 'Dock-to-dock coordination with warehouse integration.',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'E-Commerce',
    desc: 'Last-mile and fulfillment freight with speed focus.',
    image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Industrial Supply',
    desc: 'Specialized freight for industrial equipment and materials.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
  },
  {
    title: 'Pharma & Food',
    desc: 'Temperature-aware and compliance-ready transportation.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
  },
]

export default function IndustriesSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section className="section-padding bg-brand-gray-dark">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <FadeReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="accent-line" />
                <span className="label-text">Industries We Serve</span>
              </div>
            </FadeReveal>
            <MaskReveal>
              <h2 className="heading-lg text-white">
                Built for{' '}
                <span className="text-brand-red">Business</span>
              </h2>
            </MaskReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/industries" className="btn-ghost text-brand-text-secondary hover:text-white">
              All Industries
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-gray-border">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              className="relative aspect-square overflow-hidden bg-brand-gray-dark cursor-pointer group"
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Background image */}
              <motion.img
                src={industry.image}
                alt={industry.title}
                className="w-full h-full object-cover"
                animate={{ scale: hoveredIndex === i ? 1.06 : 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/40 to-brand-black/10" />
              <motion.div
                className="absolute inset-0 bg-brand-red/20"
                animate={{ opacity: hoveredIndex === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <motion.div
                  animate={{ y: hoveredIndex === i ? -8 : 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="text-white font-bold text-lg mb-1">{industry.title}</h3>
                  <motion.p
                    className="text-brand-text-secondary text-sm"
                    animate={{ opacity: hoveredIndex === i ? 1 : 0, y: hoveredIndex === i ? 0 : 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {industry.desc}
                  </motion.p>
                </motion.div>
              </div>

              {/* Top indicator */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-0.5 bg-brand-red"
                animate={{ scaleX: hoveredIndex === i ? 1 : 0 }}
                initial={{ scaleX: 0 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
