import { MessageCircle } from 'lucide-react'
import HeroShelf from './HeroShelf.jsx'
import { categories } from '../data/products.js'
import { whatsappLink } from '../data/business.js'

export default function Hero({ products }) {
  const stats = [
    { value: products.length, label: 'productos en catálogo' },
    { value: categories.length, label: 'categorías' },
    { value: 'WhatsApp', label: 'Respuesta directa' },
  ]
  return (
    <section id="inicio" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10 pb-16 lg:pt-16 lg:pb-28">
        <div className="lg:col-span-6 animate-fade-in">
          <h1 className="text-display max-w-[14ch]">Todo lo que necesitas en productos plásticos</h1>
          <p className="mt-6 text-lg lg:text-[1.1875rem] leading-[1.6] text-pizarra max-w-[52ch]">
            Cubetas, palanganas, envases, recipientes, sillas, zafacones y artículos de limpieza para tu casa o tu negocio. Revisa el catálogo y pregunta el precio de cualquier producto por WhatsApp.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#catalogo" className="btn btn-primary">Ver catálogo</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <MessageCircle size={18} aria-hidden="true" />
              Escribir por WhatsApp
            </a>
          </div>
          <dl className="mt-10 pt-6 border-t border-linea grid grid-cols-3">
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse justify-end ${i > 0 ? 'border-l border-linea pl-4' : ''}`}>
                <dt className="text-sm text-pizarra">{s.label}</dt>
                <dd className="font-extrabold text-xl sm:text-2xl [font-stretch:112%]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6">
          <HeroShelf />
        </div>
      </div>
    </section>
  )
}
