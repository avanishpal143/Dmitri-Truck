import { motion } from 'framer-motion'

export default function PageHero({ label, title, titleAccent, subtitle, image }) {
  return (
    <section className="relative h-[60vh] min-h-[480px] overflow-hidden flex items-end">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-brand-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
      <div className="noise-overlay" />

      <div className="relative z-10 container-xl pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="accent-line" />
          <span className="label-text">{label}</span>
        </motion.div>

        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="heading-lg text-white"
          >
            {title}{' '}
            {titleAccent && <span className="text-brand-red">{titleAccent}</span>}
          </motion.h1>
        </div>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-brand-text-secondary text-lg max-w-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
