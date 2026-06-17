import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal, SlideReveal, StaggerReveal, staggerItem } from '../components/ui/AnimatedText'
import CtaBanner from '../components/sections/CtaBanner'

const values = [
  {
    title: 'Reliability',
    desc: 'Our commitment to on-time, every-time performance is the foundation of every relationship we build.',
    icon: '01',
  },
  {
    title: 'Professionalism',
    desc: 'From first contact to final delivery, every interaction reflects the standard businesses deserve.',
    icon: '02',
  },
  {
    title: 'Communication',
    desc: 'Proactive updates, not reactive scrambles. You always know where your freight stands.',
    icon: '03',
  },
  {
    title: 'Partnership',
    desc: 'We invest in understanding your business so transportation becomes a strategic advantage.',
    icon: '04',
  },
  {
    title: 'Planning',
    desc: 'Great transportation is built before wheels turn. Every route, every schedule, every contingency.',
    icon: '05',
  },
  {
    title: 'Safety',
    desc: 'Protecting your cargo, our drivers, and the public is non-negotiable in every operation.',
    icon: '06',
  },
]

const ABOUT_BG = 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2000&q=80'
const TEAM_IMAGE = 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Dmitri Truck</title>
        <meta name="description" content="Learn about Dmitri Truck - a Canadian freight transportation company built on reliability, professionalism, and long-term business partnerships." />
      </Helmet>

      <PageHero
        label="Our Story"
        title="About"
        titleAccent="Dmitri Truck"
        subtitle="A Canadian transportation company built on reliability, professionalism, and long-term partnerships."
        image={ABOUT_BG}
      />

      {/* Mission */}
      <section className="section-padding bg-brand-black">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <FadeReveal>
                <div className="flex items-center gap-3 mb-8">
                  <span className="accent-line" />
                  <span className="label-text">Who We Are</span>
                </div>
              </FadeReveal>
              <MaskReveal>
                <h2 className="heading-md text-white mb-8">
                  Transportation Built Around One Principle
                </h2>
              </MaskReveal>
              <FadeReveal delay={0.2}>
                <p className="text-white font-bold text-xl italic border-l-4 border-brand-red pl-6 mb-8">
                  "Deliver freight the way business owners expect it to be delivered."
                </p>
              </FadeReveal>
              <FadeReveal delay={0.3}>
                <p className="text-brand-text-secondary leading-relaxed mb-6">
                  Dmitri Truck is a Canadian trucking and freight transportation company focused on helping 
                  businesses move products efficiently across local, regional, and long-haul routes.
                </p>
              </FadeReveal>
              <FadeReveal delay={0.4}>
                <p className="text-brand-text-secondary leading-relaxed mb-6">
                  We understand that transportation is more than moving goods from one location to another. 
                  It's about protecting timelines, supporting supply chains, and maintaining the customer trust 
                  you've worked hard to build.
                </p>
              </FadeReveal>
              <FadeReveal delay={0.5}>
                <p className="text-brand-text-secondary leading-relaxed">
                  Our team combines practical industry experience with professional logistics coordination 
                  to ensure every shipment receives the attention it deserves.
                </p>
              </FadeReveal>
            </div>
            <SlideReveal direction="left">
              <div className="relative">
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img src={TEAM_IMAGE} alt="Dmitri Truck Operations" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-brand-black/30" />
                </div>
                <div className="absolute -top-4 -right-4 w-20 h-20 border-t-2 border-r-2 border-brand-red" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b-2 border-l-2 border-brand-red" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-brand-red">
                  <p className="text-white font-bold text-sm">
                    Safely. Professionally. On time.
                  </p>
                </div>
              </div>
            </SlideReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brand-gray-dark">
        <div className="container-xl">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">Our Values</span>
            </div>
          </FadeReveal>
          <MaskReveal className="mb-16">
            <h2 className="heading-lg text-white">What We Stand For</h2>
          </MaskReveal>

          <StaggerReveal staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-gray-border">
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={staggerItem}
                className="bg-brand-gray-dark p-10 group hover:bg-brand-gray-mid transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-brand-red text-xs font-mono font-semibold">{value.icon}</span>
                  <div className="w-8 h-8 border border-brand-gray-border flex items-center justify-center 
                                  group-hover:border-brand-red group-hover:bg-brand-red transition-all duration-300">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-brand-text-secondary text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Who this is for */}
      <section className="section-padding bg-brand-black">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <FadeReveal>
              <div className="p-10 border border-brand-gray-border h-full">
                <h3 className="text-white font-black text-2xl mb-8 flex items-center gap-4">
                  <span className="w-8 h-8 bg-brand-red flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  Who This Is For
                </h3>
                <ul className="space-y-3">
                  {['Manufacturers', 'Distributors', 'Retail Supply Chains', 'Construction Companies',
                    'Warehousing Operations', 'E-Commerce Businesses', 'Industrial Suppliers',
                    'Businesses Requiring Regular Freight Transportation'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-brand-text-secondary text-sm">
                      <span className="w-1.5 h-1.5 bg-brand-red rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeReveal>
            <FadeReveal delay={0.15}>
              <div className="p-10 bg-brand-gray-dark border border-brand-gray-border h-full">
                <h3 className="text-white font-black text-2xl mb-6">Our Focus</h3>
                <p className="text-brand-text-secondary leading-relaxed mb-6">
                  We may not be the right fit for businesses looking solely for the lowest-cost 
                  transportation option regardless of reliability.
                </p>
                <p className="text-white font-medium leading-relaxed border-l-2 border-brand-red pl-6">
                  Our focus is on dependable service, communication, and long-term transportation partnerships.
                </p>
                <div className="mt-10">
                  <Link to="/contact" className="btn-primary text-xs py-3">
                    Start a Conversation
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
