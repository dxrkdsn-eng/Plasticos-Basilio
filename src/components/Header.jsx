import { useEffect, useRef, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { navLinks } from '../data/navigation.js'
import { whatsappLink } from '../data/business.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('inicio')
  const buttonRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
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
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onChange)
    }
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const els = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`sticky top-0 z-40 bg-white/90 backdrop-blur border-b transition-colors duration-200 ${scrolled ? 'border-linea' : 'border-transparent'}`}>
      <div className={`mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between transition-[height] duration-200 ease-out ${scrolled ? '' : 'md:h-[72px]'}`}>
        <a href="#inicio" aria-label="Plásticos Basilio, ir al inicio" className="rise-head rounded-control" style={{ '--i': 0 }}>
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? 'true' : undefined}
              className="link-u rise-head inline-block text-[0.9375rem] font-medium text-grafito hover:text-rojo"
              style={{ '--i': i + 1 }}
            >
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary rise-head" style={{ '--i': navLinks.length + 1 }} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            Contactar
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="md:hidden size-11 grid place-items-center rounded-control text-grafito hover:bg-niebla transition-colors duration-200 rise-head"
          style={{ '--i': 1 }}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block size-6">
            <Menu size={24} aria-hidden="true" className={`absolute inset-0 transition-[opacity,transform] duration-200 ease-out ${open ? 'opacity-0 rotate-90 scale-50' : ''}`} />
            <X size={24} aria-hidden="true" className={`absolute inset-0 transition-[opacity,transform] duration-200 ease-out ${open ? '' : 'opacity-0 -rotate-90 scale-50'}`} />
          </span>
        </button>
      </div>

      <div
        id="menu-movil"
        inert={!open}
        data-open={open}
        className={`md:hidden grid transition-[grid-template-rows] duration-250 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Móvil" className="px-5 sm:px-8 pb-5 bg-white">
            {navLinks.map((l, i) => (
              <a key={l.href} href={l.href} onClick={close} aria-current={active === l.href.slice(1) ? 'true' : undefined} style={{ '--i': i }} className="rise-menu block py-3 text-lg font-semibold border-b border-linea transition-colors duration-200 aria-[current=true]:text-rojo">
                {l.label}
              </a>
            ))}
            <a className="btn btn-primary rise-menu w-full mt-4" style={{ '--i': navLinks.length }} href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={close}>
              <MessageCircle size={18} aria-hidden="true" />
              Contactar
            </a>
          </nav>
        </div>
      </div>
      <div ref={barRef} aria-hidden="true" className="progress-bar absolute left-0 right-0 top-full h-0.5 bg-rojo pointer-events-none" />
    </header>
  )
}
