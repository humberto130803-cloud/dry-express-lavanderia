import { motion } from 'framer-motion'
import { MdWhatsapp, MdPhone } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-20 px-4 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1920&q=80)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(91,164,200,0.92) 0%, rgba(58,127,168,0.90) 100%)',
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl -translate-y-20 translate-x-20"
        style={{ background: 'var(--color-accent)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl translate-y-20 -translate-x-20"
        style={{ background: 'white' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
            style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
          >
            <MdWhatsapp size={32} style={{ color: '#25D366' }} />
          </div>

          <h2
            className="text-4xl md:text-5xl text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿Lista tu ropa para lavar?
          </h2>
          <p className="text-lg text-white/80 mb-10 leading-relaxed">
            Escríbenos ahora y en minutos coordinamos la recogida. Sin salir de casa, sin
            complicaciones.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 hover:scale-105 shadow-xl"
              style={{ background: '#25D366', boxShadow: '0 8px 32px rgba(37,211,102,0.4)' }}
            >
              <MdWhatsapp size={24} />
              Escríbenos por WhatsApp
            </a>
            <a
              href="tel:62349326"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.4)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <MdPhone size={22} />
              Llamar ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
