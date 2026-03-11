import { motion } from 'framer-motion'
import { MdStar, MdVerified, MdAccessTime, MdLocationOn } from 'react-icons/md'

const items = [
  { icon: <MdStar size={20} />, label: '4.9 / 5 en Google', color: '#F4A060' },
  { icon: <MdVerified size={20} />, label: 'Atención profesional', color: 'var(--color-primary-dark)' },
  { icon: <MdAccessTime size={20} />, label: 'Lun – Sáb, 7:30 – 18:00', color: 'var(--color-mint-dark)' },
  { icon: <MdLocationOn size={20} />, label: 'Panamá · A domicilio', color: 'var(--color-primary-deeper)' },
]

export default function TrustBar() {
  return (
    <section style={{ background: 'var(--color-primary-dark)' }}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex items-center gap-2"
          >
            <span style={{ color: item.color }}>{item.icon}</span>
            <span className="text-sm font-medium text-white/90">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
