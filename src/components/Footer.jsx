import { MdLocationOn, MdPhone, MdAccessTime, MdWhatsapp } from 'react-icons/md'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Horario', href: '#horario' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-charcoal)', color: 'white' }}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/20">
                <img src="/logo.jpg" alt="DRY EXPRESS" className="w-full h-full object-cover" />
              </div>
              <div>
                <p
                  className="text-xl leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  DRY EXPRESS
                </p>
                <p className="text-xs text-white/50">Lavandería Profesional</p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Lavamos tu ropa con esmero y la entregamos limpia en tu puerta. Servicio a domicilio y
              hoteles en Panamá.
            </p>
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ background: '#25D366' }}
            >
              <MdWhatsapp size={16} />
              Escríbenos
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-white/50">
              Navegación
            </h4>
            <ul className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-white/50">
              Contacto
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MdLocationOn size={16} className="flex-shrink-0 mt-0.5 text-white/50" />
                <span className="text-sm text-white/70">{siteConfig.business.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <MdPhone size={16} className="text-white/50" />
                <a href="tel:62349326" className="text-sm text-white/70 hover:text-white">
                  {siteConfig.business.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MdAccessTime size={16} className="text-white/50" />
                <span className="text-sm text-white/70">Lun – Sáb: 7:30 – 18:00</span>
              </div>
              <div className="flex items-center gap-2">
                <MdAccessTime size={16} className="text-white/50" />
                <span className="text-sm" style={{ color: '#ef4444' }}>
                  Domingo: Cerrado
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderColor: 'rgba(255,255,255,0.1)' }}
        >
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Lavandería DRY EXPRESS. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/40">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/70 transition-colors underline"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
