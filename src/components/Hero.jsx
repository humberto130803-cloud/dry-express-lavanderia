import { motion } from 'framer-motion'
import { MdWhatsapp, MdStar } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1920&q=80)',
        }}
      />
      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(91,164,200,0.88) 0%, rgba(58,127,168,0.82) 40%, rgba(37,82,108,0.75) 100%)',
        }}
      />

      {/* Decorative bubbles */}
      <div
        className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: 'var(--color-primary-light)' }}
      />
      <div
        className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-15 blur-2xl"
        style={{ background: 'var(--color-accent)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium mb-6"
          style={{ background: 'rgba(255,203,164,0.25)', color: 'var(--color-accent)', border: '1px solid rgba(255,203,164,0.4)' }}
        >
          <MdStar size={14} />
          <span>4.9 ★ en Google · Servicio a domicilio</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl text-white mb-4"
          style={{ fontFamily: 'var(--font-heading)', lineHeight: 1.15 }}
        >
          Tu ropa,{' '}
          <span style={{ color: 'var(--color-accent)' }}>limpia</span>
          <br />y en tu puerta.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Lavandería profesional en Panamá. Recogemos tu ropa en casa o en tu hotel y te la
          devolvemos impecable. Lunes a sábado, 7:30 a.m. – 6:00 p.m.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 hover:scale-105 shadow-xl"
            style={{ background: '#25D366', boxShadow: '0 8px 32px rgba(37,211,102,0.4)' }}
          >
            <MdWhatsapp size={24} />
            Escríbenos por WhatsApp
          </a>
          <a
            href="tel:62349326"
            className="flex items-center gap-2 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.15)',
              color: 'white',
              border: '2px solid rgba(255,255,255,0.4)',
              backdropFilter: 'blur(8px)',
            }}
          >
            📞 6234-9326
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-col items-center"
        >
          <span className="text-white/50 text-xs mb-2">Descubre más</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1"
          >
            <div className="w-1 h-2 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
