import useInViewOnce from '../lib/useInViewOnce.js'
import { PackageCheck, MessageCircle, Store } from 'lucide-react'

// PENDIENTE: validar con el cliente (las afirmaciones de este bloque son de ejemplo).
const commitments = [
  { Icon: PackageCheck, title: 'Piezas revisadas antes de entregarlas', text: 'Comprobamos que las asas estén firmes, que las tapas cierren y que el plástico no tenga fisuras.' },
  { Icon: MessageCircle, title: 'Respuestas claras por WhatsApp', text: 'Te damos precio, colores y existencias en el mismo mensaje, sin formularios ni vueltas.' },
  { Icon: Store, title: 'Precio por pieza o por cantidad', text: 'Si compras para tu negocio, tu colmado, tu escuela o una actividad, pide cotización por cantidad.' },
]

export default function About() {
  const [ref, seen] = useInViewOnce(0.25)
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <h2 id="nosotros-titulo" className="text-h2">Somos Plásticos Basilio</h2>
          <div className="mt-6 text-lg text-pizarra max-w-[62ch] space-y-5">
            <p>Vendemos productos plásticos para la casa y el negocio: cubetas, palanganas, envases, recipientes, sillas, zafacones y artículos de limpieza. Somos una comercializadora pequeña y te atendemos de forma directa.</p>
            <p>Elegimos cada producto por su resistencia y por el uso que le vas a dar. Antes de recomendarte algo, te preguntamos para qué lo necesitas: no es lo mismo una cubeta para lavar el patio que una para guardar agua.</p>
          </div>
        </div>
        <div className="lg:col-start-8 lg:col-span-5">
          <h3 className="text-h3">Nuestro compromiso</h3>
          <ul ref={ref} data-seen={seen} role="list" className="reveal mt-6 divide-y divide-linea border-y border-linea">
            {commitments.map(({ Icon, title, text }, i) => (
              <li key={title} style={{ '--i': i }} className="reveal-item py-6 flex gap-4">
                <span className="size-11 shrink-0 rounded-full bg-niebla grid place-items-center text-grafito">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="font-bold">{title}</h4>
                  <p className="mt-1 text-pizarra">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
