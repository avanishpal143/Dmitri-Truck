import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const footerLinks = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Our Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'Freight Transportation', href: '/services' },
    { label: 'Scheduled Delivery', href: '/services' },
    { label: 'Long-Haul Trucking', href: '/services' },
    { label: 'Business Logistics', href: '/services' },
  ],
  Industries: [
    { label: 'Manufacturing', href: '/industries' },
    { label: 'Distribution', href: '/industries' },
    { label: 'Warehousing', href: '/industries' },
    { label: 'E-Commerce', href: '/industries' },
  ],
}

export default function Footer() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <footer className="bg-brand-gray-dark border-t border-brand-gray-border" ref={ref}>
      {/* Top CTA Band */}
      <div className="bg-brand-red">
        <div className="container-xl py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="label-text text-white/60 mb-2">Ready to move?</p>
            <h3 className="text-2xl md:text-3xl font-black text-white">
              Let's Move Your Business Forward
            </h3>
          </div>
          <Link
            to="/contact"
            className="flex-shrink-0 bg-white text-brand-red px-8 py-4 text-sm font-bold tracking-wider uppercase
                       hover:bg-brand-off-white transition-colors duration-200 flex items-center gap-3"
          >
            Request A Quote
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-xl py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M1 3H15V16H1z" fill="white" opacity="0.9"/>
                  <path d="M15 8H19L23 12V16H15V8z" fill="white"/>
                  <circle cx="5.5" cy="18.5" r="2" fill="white"/>
                  <circle cx="18.5" cy="18.5" r="2" fill="white"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-black text-lg tracking-tight leading-none">DMITRI</div>
                <div className="text-brand-red text-[10px] font-semibold tracking-[0.3em] leading-none uppercase">TRUCK</div>
              </div>
            </Link>
            <p className="text-brand-text-secondary text-sm leading-relaxed mb-8 max-w-xs">
              A Canadian freight transportation company focused on helping businesses move products efficiently 
              across local, regional, and long-haul routes.
            </p>
            <div className="space-y-2 text-sm text-brand-text-muted">
              <p>50 Village Vista Way</p>
              <p>Vaughan, Ontario L6A 3S4</p>
              <p>Canada</p>
              <p className="pt-2 text-brand-text-secondary hover:text-white transition-colors">
                <a href="mailto:info@dmitritruck.com">info@dmitritruck.com</a>
              </p>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="label-text mb-6">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-brand-text-secondary text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="divider mt-16 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-brand-text-muted text-xs">
          <p>© 2025 Dmitri Truck. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
