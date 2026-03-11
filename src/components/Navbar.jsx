import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdMenu, MdClose } from 'react-icons/md'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Horario', href: '#horario' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-primary-dark/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-dark shadow-sm">
            <img src="/logo.jpg" alt="DRY EXPRESS" className="w-full h-full object-cover" />
          </div>
          <div>
            <span
              className="block text-lg leading-tight"
              style={{
                fontFamily: 'var(--font-heading)',
                color: scrolled ? 'var(--color-charcoal)' : 'white',
              }}
            >
              DRY EXPRESS
            </span>
            <span
              className="block text-[10px] leading-tight"
              style={{ color: scrolled ? 'var(--color-primary-deeper)' : 'var(--color-primary-light)' }}
            >
              Lavandería
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: scrolled ? 'var(--color-charcoal)' : 'white' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary-dark)')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = scrolled ? 'var(--color-charcoal)' : 'white')
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full text-sm font-semibold text-white transition-transform duration-200 hover:scale-105"
            style={{ background: '#25D366' }}
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: scrolled ? 'var(--color-charcoal)' : 'white' }}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-cream-dark"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-medium py-2 border-b border-cream-dark last:border-0"
                  style={{ color: 'var(--color-charcoal)' }}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-2 rounded-full text-sm font-semibold text-white text-center"
                style={{ background: '#25D366' }}
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
