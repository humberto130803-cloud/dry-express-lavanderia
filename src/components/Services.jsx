import { motion } from 'framer-motion'
import {
  MdLocalLaundryService,
  MdDeliveryDining,
  MdHotel,
  MdFlashOn,
} from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = {
  MdLocalLaundryService,
  MdDeliveryDining,
  MdHotel,
  MdFlashOn,
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 px-4" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
            style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary-deeper)' }}
          >
            Nuestros Servicios
          </span>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Todo lo que necesitas,
            <br />
            <span style={{ color: 'var(--color-primary-dark)' }}>en un solo lugar</span>
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: 'var(--color-charcoal-light)' }}>
            Desde el lavado básico hasta la entrega en tu puerta. Cuidamos tu ropa como si fuera
            nuestra.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 ${
                  service.highlight ? 'shadow-xl' : 'shadow-md hover:shadow-lg'
                }`}
                style={
                  service.highlight
                    ? {
                        background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary-deeper))',
                        color: 'white',
                      }
                    : {
                        background: 'white',
                        color: 'var(--color-charcoal)',
                      }
                }
              >
                {service.highlight && (
                  <div
                    className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: 'var(--color-accent)', color: 'var(--color-charcoal)' }}
                  >
                    ★ Destacado
                  </div>
                )}

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={
                    service.highlight
                      ? { background: 'rgba(255,255,255,0.2)' }
                      : { background: 'var(--color-primary-light)' }
                  }
                >
                  <Icon
                    size={24}
                    style={{ color: service.highlight ? 'white' : 'var(--color-primary-dark)' }}
                  />
                </div>

                <div>
                  <h3
                    className="text-lg font-bold mb-1"
                    style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.01em' }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: service.highlight ? 'rgba(255,255,255,0.85)' : 'var(--color-charcoal-light)' }}
                  >
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
