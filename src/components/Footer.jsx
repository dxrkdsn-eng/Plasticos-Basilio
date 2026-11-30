import Logo from './Logo.jsx'
import { navLinks } from '../data/navigation.js'
import { business, whatsappLink } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="on-dark bg-grafito text-white/70 pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a href="#inicio" aria-label="Plásticos Basilio, ir al inicio" className="inline-block rounded-control">
              <Logo inverse />
            </a>
            <p className="mt-4 max-w-[36ch]">Productos plásticos para el hogar y el negocio.</p>
          </div>
          <div className="md:col-span-3">
            <h2 className="text-white font-semibold text-sm">Navegación</h2>
            <ul role="list" className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="link-u hover:text-white">{l.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h2 className="text-white font-semibold text-sm">Contacto</h2>
            <ul role="list" className="mt-4 space-y-2">
              <li><a href={business.phoneHref} className="hover:text-white">{business.phoneDisplay}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li>
              <li>{business.address}</li>
              {business.email && <li><a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a></li>}
            </ul>
          </div>
        </div>
        <p className="mt-12 pt-6 border-t border-white/10 text-sm">
          © {new Date().getFullYear()} Plásticos Basilio. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
