import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'

const trustIndicators = [
  'Professional Transportation Team',
  'Commercial Freight Solutions',
  'Reliable Scheduling',
  'Safety-Focused Operations',
]

// Cinematic hero using a high-quality Unsplash trucking image
const HERO_IMAGE = 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=80'

export default function Hero() {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 200])
  const opacity = useTransform(scrollY, [0, 600], [1, 0])
  const scale = useTransform(scrollY, [0, 600], [1, 1.06])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo('.hero-eyebrow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .fromTo('.hero-line-1', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, '-=0.2')
      .fromTo('.hero-line-2', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, '-=0.6')
      .fromTo('.hero-line-3', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' }, '-=0.6')
      .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1 }, '-=0.3')
      .fromTo('.hero-trust', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08 }, '-=0.2')
      .fromTo('.hero-scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.1')
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] overflow-hidden flex items-end">
      {/* Cinematic Background */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/70 to-brand-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40" />
        <div className="noise-overlay" />
      </motion.div>

      {/* Red accent bar - left edge */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red z-10" />

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 w-full pb-20 md:pb-28">
        <div className="container-xl">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <div className="hero-eyebrow opacity-0 flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-brand-red" />
              <span className="label-text">Canadian Freight Transportation</span>
            </div>

            {/* Headline */}
            <div className="overflow-hidden mb-2">
              <h1 className="hero-line-1 opacity-0 text-5xl md:text-7xl lg:text-[84px] font-black leading-none tracking-tighter text-white">
                Moving Canada's
              </h1>
            </div>
            <div className="overflow-hidden mb-2">
              <h1 className="hero-line-2 opacity-0 text-5xl md:text-7xl lg:text-[84px] font-black leading-none tracking-tighter text-white">
                Freight With
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <h1 className="hero-line-3 opacity-0 text-5xl md:text-7xl lg:text-[84px] font-black leading-none tracking-tighter">
                <span className="text-brand-red">Reliability</span>{' '}
                <span className="text-white">You Can</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="hero-sub opacity-0 text-lg md:text-xl text-brand-text-secondary leading-relaxed max-w-xl mb-10">
              Dependable transportation solutions for businesses that cannot afford delays.{' '}
              <span className="text-white font-medium">Safely. Professionally. On time.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-14">
              <Link to="/contact" className="hero-cta opacity-0 btn-primary">
                Get A Freight Quote
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/services" className="hero-cta opacity-0 btn-secondary">
                Our Services
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {trustIndicators.map((item) => (
                <div key={item} className="hero-trust opacity-0 flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span className="text-brand-text-secondary text-xs font-medium tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator opacity-0 absolute bottom-10 right-10 md:right-16 z-10 flex flex-col items-center gap-3">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-brand-red" />
        <span className="label-text rotate-90 origin-center" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
      </div>

      {/* Stats strip */}
      <div className="absolute bottom-0 right-0 z-10 hidden lg:flex">
        {[
          { value: '10+', label: 'Years Experience' },
          { value: '500+', label: 'Clients Served' },
          { value: '99%', label: 'On-Time Delivery' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className={`px-8 py-5 bg-brand-black/80 backdrop-blur-sm border-l border-brand-gray-border ${
              i === 0 ? 'border-t border-brand-gray-border' : 'border-t border-brand-gray-border'
            }`}
          >
            <div className="text-2xl font-black text-brand-red">{stat.value}</div>
            <div className="text-brand-text-muted text-xs font-medium mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
