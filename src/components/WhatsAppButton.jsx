import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdWhatsapp, MdClose } from 'react-icons/md'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltipOpen, setTooltipOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true)
      setTimeout(() => setTooltipOpen(true), 800)
      setTimeout(() => setTooltipOpen(false), 5000)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const waUrl = `${siteConfig.business.whatsapp}?text=${encodeURIComponent(siteConfig.business.whatsappMessage)}`

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
          {/* Tooltip */}
          <AnimatePresence>
            {tooltipOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl shadow-xl max-w-[220px]"
                style={{ background: 'white', border: '1px solid var(--color-cream-dark)' }}
              >
                <p className="text-sm" style={{ color: 'var(--color-charcoal)' }}>
                  ¡Escríbenos! Recogemos tu ropa hoy 🧺
                </p>
                <button onClick={() => setTooltipOpen(false)} className="flex-shrink-0">
                  <MdClose size={14} style={{ color: 'var(--color-charcoal-light)' }} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
            style={{ background: '#25D366', boxShadow: '0 8px 32px rgba(37,211,102,0.5)' }}
            aria-label="Contactar por WhatsApp"
            onClick={() => setTooltipOpen(false)}
          >
            <MdWhatsapp size={30} color="white" />
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  )
}
