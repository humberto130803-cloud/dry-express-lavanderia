import { motion } from 'framer-motion'
import { MdFavorite, MdPeople, MdEco } from 'react-icons/md'

const pillars = [
  {
    icon: <MdFavorite size={22} />,
    title: 'Cuidado genuino',
    desc: 'Tratamos cada prenda con el mismo esmero que lo haría un familiar.',
    color: 'var(--color-accent-dark)',
  },
  {
    icon: <MdPeople size={22} />,
    title: 'Atención personalizada',
    desc: 'No eres un número. Coordinamos el servicio según tus tiempos.',
    color: 'var(--color-primary-dark)',
  },
  {
    icon: <MdEco size={22} />,
    title: 'Servicio de confianza',
    desc: 'Más de una reseña habla por sí sola: 4.9 ★ en Google.',
    color: 'var(--color-mint-dark)',
  },
]

export default function About() {
  return (
    <section className="py-20 px-4" style={{ background: 'white' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80"
              alt="Lavandería DRY EXPRESS"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute -bottom-5 -right-5 rounded-2xl p-4 shadow-xl flex items-center gap-3"
            style={{ background: 'white', border: '2px solid var(--color-cream-dark)' }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--color-primary-light)' }}
            >
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary-darker)' }}
              >
                4.9
              </span>
            </div>
            <div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: '#F4A060' }}>★</span>
                ))}
              </div>
              <p className="text-xs" style={{ color: 'var(--color-charcoal-light)' }}>
                Valoración en Google
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary-deeper)' }}
          >
            ¿Quiénes somos?
          </span>
          <h2
            className="text-4xl md:text-5xl mb-5"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Lavandería de barrio
            <br />
            <span style={{ color: 'var(--color-primary-dark)' }}>con trato profesional</span>
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--color-charcoal-light)' }}>
            En <strong style={{ color: 'var(--color-charcoal)' }}>DRY EXPRESS</strong> nos dedicamos
            a cuidar tu ropa como si fuera nuestra. Somos una lavandería familiar ubicada en Panamá,
            accesible, puntual y de confianza. Nuestro servicio a domicilio para hogares y hoteles
            es lo que nos hace únicos: <em>tú te quedas en casa y nosotros hacemos el resto.</em>
          </p>

          {/* Pillars */}
          <div className="flex flex-col gap-4">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-cream)', color: p.color }}
                >
                  {p.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-charcoal)' }}>
                    {p.title}
                  </h4>
                  <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
