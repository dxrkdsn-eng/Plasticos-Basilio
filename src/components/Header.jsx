import { useEffect, useRef, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { navLinks } from '../data/navigation.js'
import { whatsappLink } from '../data/business.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen((was) => {
          if (was) buttonRef.current?.focus()
          return false
        })
      }
    }
    document.addEventListener('keydown', onKey)
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => setOpen(false)
    mq.addEventListener('change', onChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`sticky top-0 z-40 bg-white/90 backdrop-blur border-b transition-colors duration-200 ${scrolled ? 'border-linea' : 'border-transparent'}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between">
        <a href="#inicio" aria-label="Plásticos Basilio, ir al inicio" className="rounded-control">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.9375rem] font-medium text-grafito hover:text-rojo underline-offset-8 decoration-2 hover:underline">
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            Contactar
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="md:hidden size-11 grid place-items-center rounded-control text-grafito hover:bg-niebla"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="menu-movil"
        inert={!open}
        className={`md:hidden grid transition-[grid-template-rows] duration-250 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Móvil" className="px-5 sm:px-8 pb-5 bg-white">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="block py-3 text-lg font-semibold border-b border-linea">
                {l.label}
              </a>
            ))}
            <a className="btn btn-primary w-full mt-4" href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={close}>
              <MessageCircle size={18} aria-hidden="true" />
              Contactar
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
