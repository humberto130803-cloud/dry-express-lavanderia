import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdExpandMore, MdExpandLess } from 'react-icons/md'
import siteConfig from '../siteConfig'

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-2xl overflow-hidden shadow-sm"
      style={{ border: '1px solid var(--color-cream-dark)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors duration-200"
        style={{
          background: open ? 'var(--color-primary-light)' : 'white',
          color: 'var(--color-charcoal)',
        }}
      >
        <span
          className="font-semibold text-sm pr-4"
          style={{ color: open ? 'var(--color-primary-deeper)' : 'var(--color-charcoal)' }}
        >
          {faq.question}
        </span>
        <span style={{ color: 'var(--color-primary-dark)', flexShrink: 0 }}>
          {open ? <MdExpandLess size={20} /> : <MdExpandMore size={20} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="px-6 py-4 text-sm leading-relaxed border-t"
              style={{
                color: 'var(--color-charcoal-light)',
                borderColor: 'var(--color-cream-dark)',
                background: 'white',
              }}
            >
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-4" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
            style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary-deeper)' }}
          >
            Preguntas frecuentes
          </span>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            ¿Tienes{' '}
            <span style={{ color: 'var(--color-primary-dark)' }}>dudas?</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
