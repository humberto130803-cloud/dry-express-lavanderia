import { motion } from 'framer-motion'
import { MdStar, MdFormatQuote } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-20 px-4" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-5xl mx-auto">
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
            Reseñas de Google
          </span>
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Lo que dicen{' '}
            <span style={{ color: 'var(--color-primary-dark)' }}>nuestros clientes</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <MdStar key={i} size={20} style={{ color: '#F4A060' }} />
              ))}
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--color-charcoal)' }}>
              4.9
            </span>
            <span style={{ color: 'var(--color-charcoal-light)' }}>en Google</span>
          </div>
        </motion.div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-2xl p-6 shadow-md flex flex-col gap-4 relative"
              style={{ background: 'white' }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'var(--color-primary-light)' }}
              >
                <MdFormatQuote size={16} style={{ color: 'var(--color-primary-dark)' }} />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, j) => (
                  <MdStar key={j} size={16} style={{ color: '#F4A060' }} />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm leading-relaxed italic" style={{ color: 'var(--color-charcoal)' }}>
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t" style={{ borderColor: 'var(--color-cream-dark)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary-deeper))' }}
                >
                  {review.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>
                    {review.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-charcoal-light)' }}>
                    Cliente verificado · Google
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-sm mb-3" style={{ color: 'var(--color-charcoal-light)' }}>
            ¿Eres cliente? Ayúdanos dejando tu reseña en Google
          </p>
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow"
            style={{
              background: 'white',
              color: 'var(--color-charcoal)',
              border: '2px solid var(--color-cream-dark)',
            }}
          >
            ⭐ Dejar una reseña
          </a>
        </motion.div>
      </div>
    </section>
  )
}
