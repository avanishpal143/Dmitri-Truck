import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import { FadeReveal, MaskReveal } from '../components/ui/AnimatedText'

const CONTACT_BG = 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=2000&q=80'

const shipmentTypes = [
  'Freight Transportation',
  'Scheduled Delivery Services',
  'Regional Trucking',
  'Long-Haul Trucking',
  'Business Logistics Support',
  'Dedicated Freight Solutions',
  'Other',
]

const faqs = [
  {
    q: 'What types of freight do you transport?',
    a: 'We support a wide range of commercial freight transportation needs depending on shipment requirements and logistics planning.',
  },
  {
    q: 'Do you provide long-haul transportation?',
    a: 'Yes. We support both regional and longer-distance freight transportation throughout Canada.',
  },
  {
    q: 'Can businesses schedule recurring shipments?',
    a: 'Absolutely. We work with organizations requiring ongoing transportation support.',
  },
  {
    q: 'How quickly can I receive a quote?',
    a: 'Most quote requests receive prompt review and response from our team.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Yes. We support businesses of various sizes, from growing companies to established organizations.',
  },
  {
    q: 'Why choose Dmitri Truck over a larger carrier?',
    a: 'Many clients value our responsive communication, flexibility, and relationship-focused approach.',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '',
    shipmentType: '', pickup: '', destination: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, connect to backend/email service
    setSubmitted(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact & Get A Quote | Dmitri Truck</title>
        <meta name="description" content="Request a freight quote or book a consultation with Dmitri Truck. Located at 50 Village Vista Way, Vaughan, Ontario. Serving businesses across Canada." />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })}</script>
      </Helmet>

      <PageHero
        label="Get In Touch"
        title="Start A"
        titleAccent="Conversation"
        subtitle="Freight delayed is opportunity delayed. Let's build a transportation partnership that keeps your business moving."
        image={CONTACT_BG}
      />

      {/* Contact Form Section */}
      <section className="section-padding bg-brand-black">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <FadeReveal>
                <div className="flex items-center gap-3 mb-8">
                  <span className="accent-line" />
                  <span className="label-text">Office Information</span>
                </div>
              </FadeReveal>

              <FadeReveal delay={0.1}>
                <div className="space-y-8 mb-12">
                  <div>
                    <h3 className="label-text text-brand-red mb-3">Address</h3>
                    <address className="text-brand-text-secondary not-italic leading-relaxed text-sm">
                      50 Village Vista Way<br />
                      Vaughan, Ontario L6A 3S4<br />
                      Canada
                    </address>
                  </div>
                  <div>
                    <h3 className="label-text text-brand-red mb-3">Email</h3>
                    <a href="mailto:info@dmitritruck.com" className="text-brand-text-secondary text-sm hover:text-white transition-colors">
                      info@dmitritruck.com
                    </a>
                  </div>
                  <div>
                    <h3 className="label-text text-brand-red mb-3">Service Area</h3>
                    <p className="text-brand-text-secondary text-sm">
                      Local, Regional & Long-Haul<br />
                      Across Canada
                    </p>
                  </div>
                </div>
              </FadeReveal>

              {/* Map placeholder */}
              <FadeReveal delay={0.2}>
                <div className="relative overflow-hidden bg-brand-gray-dark border border-brand-gray-border aspect-[4/3] mb-8">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8B0000" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span className="text-brand-text-muted text-sm text-center px-4">
                      50 Village Vista Way<br />Vaughan, Ontario
                    </span>
                    <a
                      href="https://maps.google.com/?q=50+Village+Vista+Way+Vaughan+Ontario"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-red text-xs font-semibold hover:text-brand-red-light transition-colors"
                    >
                      Open in Maps →
                    </a>
                  </div>
                </div>
              </FadeReveal>

              {/* Quick stats */}
              <FadeReveal delay={0.3}>
                <div className="grid grid-cols-2 gap-0 border border-brand-gray-border">
                  {[
                    { label: 'Response Time', value: 'Same Day' },
                    { label: 'Coverage', value: 'All Canada' },
                    { label: 'Service', value: '24/7 Available' },
                    { label: 'Experience', value: '10+ Years' },
                  ].map((stat, i) => (
                    <div
                      key={stat.label}
                      className={`p-5 ${[0,1].includes(i) ? 'border-b border-brand-gray-border' : ''} ${[0,2].includes(i) ? 'border-r border-brand-gray-border' : ''}`}
                    >
                      <div className="text-white font-bold text-sm">{stat.value}</div>
                      <div className="text-brand-text-muted text-xs mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </FadeReveal>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <FadeReveal>
                <div className="flex items-center gap-3 mb-8">
                  <span className="accent-line" />
                  <span className="label-text">Quote Request</span>
                </div>
                <h2 className="heading-md text-white mb-8">Request A Freight Quote</h2>
              </FadeReveal>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 bg-brand-gray-dark border border-brand-gray-border text-center"
                >
                  <div className="w-16 h-16 bg-brand-red flex items-center justify-center mx-auto mb-6">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3 className="text-white font-black text-2xl mb-4">Quote Request Received</h3>
                  <p className="text-brand-text-secondary leading-relaxed mb-8">
                    Thank you for reaching out. Our team will review your requirements and respond promptly.
                  </p>
                  <p className="text-brand-text-muted text-sm italic">
                    Fast response. Reliable service. No unnecessary complications.
                  </p>
                </motion.div>
              ) : (
                <FadeReveal delay={0.1}>
                  <form onSubmit={handleSubmit} className="space-y-0 border border-brand-gray-border">
                    {/* Contact Info Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="p-6 border-b border-brand-gray-border md:border-r">
                        <label className="label-text block mb-2">Full Name *</label>
                        <input
                          type="text" name="name" required value={formData.name} onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                      <div className="p-6 border-b border-brand-gray-border">
                        <label className="label-text block mb-2">Company</label>
                        <input
                          type="text" name="company" value={formData.company} onChange={handleChange}
                          placeholder="Your company name"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="p-6 border-b border-brand-gray-border md:border-r">
                        <label className="label-text block mb-2">Email Address *</label>
                        <input
                          type="email" name="email" required value={formData.email} onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                      <div className="p-6 border-b border-brand-gray-border">
                        <label className="label-text block mb-2">Phone Number</label>
                        <input
                          type="tel" name="phone" value={formData.phone} onChange={handleChange}
                          placeholder="+1 (000) 000-0000"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                    </div>

                    {/* Shipment Type */}
                    <div className="p-6 border-b border-brand-gray-border">
                      <label className="label-text block mb-3">Shipment Type</label>
                      <div className="flex flex-wrap gap-2">
                        {shipmentTypes.map(type => (
                          <button
                            key={type} type="button"
                            onClick={() => setFormData(p => ({ ...p, shipmentType: type }))}
                            className={`px-4 py-2 text-xs font-medium border transition-all duration-200 ${
                              formData.shipmentType === type
                                ? 'bg-brand-red border-brand-red text-white'
                                : 'border-brand-gray-border text-brand-text-muted hover:border-white hover:text-white'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Route */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="p-6 border-b border-brand-gray-border md:border-r">
                        <label className="label-text block mb-2">Pickup Location</label>
                        <input
                          type="text" name="pickup" value={formData.pickup} onChange={handleChange}
                          placeholder="City, Province"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                      <div className="p-6 border-b border-brand-gray-border">
                        <label className="label-text block mb-2">Destination</label>
                        <input
                          type="text" name="destination" value={formData.destination} onChange={handleChange}
                          placeholder="City, Province"
                          className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="p-6 border-b border-brand-gray-border">
                      <label className="label-text block mb-2">Message / Additional Details</label>
                      <textarea
                        name="message" rows="5" value={formData.message} onChange={handleChange}
                        placeholder="Tell us more about your shipment requirements, schedule, volume, or anything else that's relevant..."
                        className="w-full bg-transparent text-white text-sm placeholder-brand-text-muted border-b border-brand-gray-border pb-2 pt-1 focus:outline-none focus:border-brand-red transition-colors resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <p className="text-brand-text-muted text-xs italic">
                        Fast response. Reliable service. No unnecessary complications.
                      </p>
                      <button type="submit" className="btn-primary flex-shrink-0">
                        Send Quote Request
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </button>
                    </div>
                  </form>
                </FadeReveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-brand-gray-dark">
        <div className="container-xl max-w-4xl">
          <FadeReveal>
            <div className="flex items-center gap-3 mb-6">
              <span className="accent-line" />
              <span className="label-text">FAQ</span>
            </div>
          </FadeReveal>
          <MaskReveal className="mb-12">
            <h2 className="heading-md text-white">Frequently Asked Questions</h2>
          </MaskReveal>

          <div className="space-y-0 border border-brand-gray-border">
            {faqs.map((faq, i) => (
              <FadeReveal key={faq.q} delay={i * 0.05}>
                <div className={`${i < faqs.length - 1 ? 'border-b border-brand-gray-border' : ''}`}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-6 group"
                  >
                    <span className={`font-bold text-base transition-colors ${openFaq === i ? 'text-brand-red' : 'text-white group-hover:text-brand-red'}`}>
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-6 h-6 flex items-center justify-center border border-brand-gray-border flex-shrink-0 mt-0.5"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                    </motion.div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 md:px-8 pb-6">
                      <p className="text-brand-text-secondary leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                </div>
              </FadeReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
