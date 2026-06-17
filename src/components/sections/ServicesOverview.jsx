import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FadeReveal, MaskReveal, StaggerReveal, staggerItem } from '../ui/AnimatedText'

const services = [
  {
    id: 'freight',
    number: '01',
    title: 'Freight Transportation',
    short: 'Safe and efficient transportation of commercial freight across Canada.',
    desc: 'End-to-end freight transportation solutions tailored for businesses that demand reliability. Our professional drivers and modern fleet ensure your cargo arrives safely, on schedule.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    tags: ['Cross-Canada', 'Commercial Freight', 'Safety Certified'],
  },
  {
    id: 'scheduled',
    number: '02',
    title: 'Scheduled Delivery',
    short: 'Consistent transportation support for businesses with recurring shipping requirements.',
    desc: 'Structured delivery schedules that integrate seamlessly with your operations. Eliminate uncertainty with predictable, reliable transportation on your timeline.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    tags: ['Recurring Routes', 'Predictable Timing', 'Supply Chain Ready'],
  },
  {
    id: 'regional',
    number: '03',
    title: 'Regional & Long-Haul',
    short: 'Flexible route coverage across provinces and major transportation corridors.',
    desc: 'From regional distribution to interprovincial long-haul, we cover the routes your business depends on. Flexible, scalable, and always professional.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    tags: ['Multi-Province', 'Long-Haul', 'Major Corridors'],
  },
  {
    id: 'logistics',
    number: '04',
    title: 'Business Logistics Support',
    short: 'Transportation planning designed to improve delivery efficiency and reduce friction.',
    desc: 'Beyond moving freight, we provide logistics intelligence that helps your business operate more efficiently. Route optimization, scheduling coordination, and operational support.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
    tags: ['Route Optimization', 'Logistics Planning', 'Efficiency Focus'],
  },
  {
    id: 'dedicated',
    number: '05',
    title: 'Dedicated Freight Solutions',
    short: 'Custom transportation arrangements for organizations with ongoing shipping needs.',
    desc: 'For businesses requiring dedicated capacity, we build customized transportation programs. Exclusive equipment, priority scheduling, and a carrier that knows your operation.',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&q=80',
    tags: ['Dedicated Capacity', 'Custom Programs', 'Priority Service'],
  },
]

export default function ServicesOverview() {
  const [activeService, setActiveService] = useState(services[0])
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-padding bg-brand-black" ref={ref}>
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <FadeReveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="accent-line" />
                <span className="label-text">Our Services</span>
              </div>
            </FadeReveal>
            <MaskReveal>
              <h2 className="heading-lg text-white">
                Transportation{' '}
                <span className="text-brand-red">Solutions</span>
              </h2>
            </MaskReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/services" className="btn-ghost text-brand-text-secondary hover:text-white">
              View All Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 border border-brand-gray-border">
          {/* Service List */}
          <div className="lg:col-span-2 border-r border-brand-gray-border">
            {services.map((service, i) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`w-full text-left p-8 flex items-center gap-6 transition-all duration-300 group
                  ${i < services.length - 1 ? 'border-b border-brand-gray-border' : ''}
                  ${activeService.id === service.id ? 'bg-brand-gray-mid' : 'hover:bg-brand-gray-dark'}
                `}
              >
                <span className={`text-xs font-mono font-semibold transition-colors ${
                  activeService.id === service.id ? 'text-brand-red' : 'text-brand-text-muted'
                }`}>
                  {service.number}
                </span>
                <div className="flex-1">
                  <h3 className={`font-bold text-base transition-colors ${
                    activeService.id === service.id ? 'text-white' : 'text-brand-text-secondary group-hover:text-white'
                  }`}>
                    {service.title}
                  </h3>
                  <p className="text-brand-text-muted text-xs mt-1 line-clamp-1">{service.short}</p>
                </div>
                <div className={`w-6 h-6 flex items-center justify-center transition-all duration-300 ${
                  activeService.id === service.id ? 'text-brand-red' : 'text-brand-gray-border group-hover:text-white'
                }`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>

          {/* Active Service Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-3 relative"
            >
              <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full min-h-[300px] overflow-hidden">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <div className="flex gap-2 mb-4 flex-wrap">
                  {activeService.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 bg-brand-red/20 border border-brand-red/30 text-brand-red">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-white font-black text-2xl md:text-3xl mb-3">{activeService.title}</h3>
                <p className="text-brand-text-secondary leading-relaxed mb-6 max-w-xl">
                  {activeService.desc}
                </p>
                <Link to="/services" className="btn-ghost text-brand-red">
                  Learn More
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
  )
}
