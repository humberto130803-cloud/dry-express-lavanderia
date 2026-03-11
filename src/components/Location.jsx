import { motion } from 'framer-motion'
import { MdLocationOn, MdPhone, MdAccessTime, MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Location() {
  const today = new Date().getDay() // 0=Sun, 1=Mon...

  return (
    <section id="horario" className="py-20 px-4" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary-deeper)' }}
          >
            Dónde estamos
          </span>
          <h2
            className="text-4xl md:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Visítanos o{' '}
            <span style={{ color: 'var(--color-primary-dark)' }}>llámanos</span>
          </h2>

          {/* Contact Info */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'var(--color-primary-light)' }}
              >
                <MdLocationOn size={20} style={{ color: 'var(--color-primary-dark)' }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-charcoal)' }}>
                  Dirección
                </p>
                <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>
                  {siteConfig.business.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--color-primary-light)' }}
              >
                <MdPhone size={20} style={{ color: 'var(--color-primary-dark)' }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-charcoal)' }}>
                  Teléfono
                </p>
                <a
                  href="tel:62349326"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--color-primary-dark)' }}
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: '#dcfce7' }}
              >
                <MdWhatsapp size={20} style={{ color: '#16a34a' }} />
              </div>
              <div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-charcoal)' }}>
                  WhatsApp
                </p>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                  style={{ color: '#16a34a' }}
                >
                  +507 6234-9326
                </a>
              </div>
            </div>
          </div>

          {/* Hours Table */}
          <div
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: 'var(--color-cream-dark)' }}
          >
            <div
              className="px-4 py-3 flex items-center gap-2"
              style={{ background: 'var(--color-primary-dark)' }}
            >
              <MdAccessTime size={18} style={{ color: 'white' }} />
              <span className="text-sm font-semibold text-white">Horario de atención</span>
            </div>
            <div className="divide-y" style={{ divideColor: 'var(--color-cream-dark)' }}>
              {siteConfig.hours.map((h, i) => {
                const dayIndex = i === 6 ? 0 : i + 1 // Mon=1..Sat=6,Sun=0
                const isToday = dayIndex === today
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between px-4 py-2.5"
                    style={{
                      background: isToday ? 'var(--color-primary-light)' : 'white',
                      borderBottom: '1px solid var(--color-cream-dark)',
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: isToday ? 'var(--color-primary-deeper)' : 'var(--color-charcoal)' }}
                    >
                      {h.day}
                      {isToday && (
                        <span
                          className="ml-2 text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                          style={{ background: 'var(--color-primary-dark)', color: 'white' }}
                        >
                          Hoy
                        </span>
                      )}
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: h.closed ? '#ef4444' : 'var(--color-charcoal-light)' }}
                    >
                      {h.closed ? 'Cerrado' : `${h.open} – ${h.close}`}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Map Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          {/* Local photo */}
          <div className="rounded-2xl overflow-hidden shadow-xl aspect-video">
            <img
              src="/logo.jpg"
              alt="Lavandería DRY EXPRESS - Local"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden shadow-xl" style={{ height: '280px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.4!2d-79.52!3d8.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f21bcfbffb%3A0x26c74b16c4ff2d18!2sLavandera%20DRY%20EXPRESS!5e0!3m2!1ses!2spa!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Lavandería DRY EXPRESS"
            />
          </div>

          <a
            href="https://www.google.com/maps/search/Lavanderia+DRY+EXPRESS+Panama"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary-deeper)',
            }}
          >
            <MdLocationOn size={18} />
            Abrir en Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  )
}
