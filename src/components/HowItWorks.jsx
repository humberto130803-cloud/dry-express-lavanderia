import { motion } from 'framer-motion'
import { MdWhatsapp, MdDirectionsCar, MdCheckCircle } from 'react-icons/md'
import siteConfig from '../siteConfig'

const iconMap = {
  MdWhatsapp,
  MdDirectionsCar,
  MdCheckCircle,
}

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="py-20 px-4 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, var(--color-primary-light) 0%, var(--color-mint) 50%, var(--color-cream) 100%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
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
            style={{ background: 'white', color: 'var(--color-primary-deeper)' }}
          >
            Cómo funciona
          </span>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Simple, rápido y
            <br />
            <span style={{ color: 'var(--color-primary-darker)' }}>sin complicaciones</span>
          </h2>
          <p className="max-w-xl mx-auto text-base" style={{ color: 'var(--color-charcoal-light)' }}>
            En 3 pasos te damos el servicio que necesitas sin que tengas que moverse de tu casa.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line on desktop */}
          <div
            className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 z-0"
            style={{ background: 'linear-gradient(90deg, var(--color-primary-dark), var(--color-mint-dark))' }}
          />

          {siteConfig.steps.map((step, i) => {
            const Icon = iconMap[step.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Step number circle */}
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center mb-5 shadow-lg relative"
                  style={{
                    background:
                      i === 0
                        ? 'linear-gradient(135deg, #25D366, #128C7E)'
                        : i === 1
                        ? 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary-deeper))'
                        : 'linear-gradient(135deg, var(--color-mint-dark), #4CAF50)',
                  }}
                >
                  <Icon size={36} style={{ color: 'white' }} />
                  <div
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shadow"
                    style={{
                      background: 'white',
                      color: 'var(--color-charcoal)',
                      border: '2px solid var(--color-cream)',
                    }}
                  >
                    {i + 1}
                  </div>
                </div>

                <h3
                  className="text-xl font-bold mb-2"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--color-charcoal-light)' }}>
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg"
            style={{ background: '#25D366' }}
          >
            <MdWhatsapp size={22} />
            Solicitar servicio ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
