import { Phone, MapPin, Clock, Mail, MessageCircle } from 'lucide-react'
import { business, mapsLink, whatsappLink } from '../data/business.js'

function Row({ Icon, label, action, children }) {
  return (
    <li className="py-5 transition-colors duration-200 hover:bg-white/50 grid grid-cols-[2.75rem_1fr] sm:grid-cols-[2.75rem_1fr_auto] gap-x-4 gap-y-2 items-start">
      <span className="size-11 rounded-full bg-white grid place-items-center text-grafito">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-pizarra">{label}</p>
        <div className="font-semibold">{children}</div>
      </div>
      {action && (
        <a
          href={action.href}
          {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="col-start-2 sm:col-start-auto text-sm font-semibold text-rojo hover:text-rojo-oscuro underline underline-offset-4 min-h-6"
        >
          {action.label}
        </a>
      )}
    </li>
  )
}

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-niebla py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="contacto-titulo" className="text-h2">Contacto</h2>
        <p className="mt-4 text-lg text-pizarra max-w-[52ch]">
          Escríbenos por WhatsApp para consultar precios y existencias, o visítanos en el local.
        </p>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ul role="list" className="lg:col-span-7 divide-y divide-linea border-y border-linea">
            <Row Icon={Phone} label="Teléfono" action={{ href: business.phoneHref, label: 'Llamar' }}>{business.phoneDisplay}</Row>
            <Row Icon={MapPin} label="Dirección" action={{ href: mapsLink, label: 'Cómo llegar', external: true }}>{business.address}</Row>
            <Row Icon={Clock} label="Horario">
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5">
                {business.hours.map((h) => (
                  <div key={h.days} className="contents">
                    <dt className="font-semibold">{h.days}</dt>
                    <dd className="font-normal text-pizarra">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </Row>
            {business.email && (
              <Row Icon={Mail} label="Correo" action={{ href: `mailto:${business.email}`, label: 'Escribir' }}>{business.email}</Row>
            )}
          </ul>

          <div className="lg:col-span-5 order-first lg:order-none bg-white rounded-panel shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 p-6 sm:p-8">
            <span className="size-12 rounded-full bg-rojo text-white grid place-items-center">
              <MessageCircle className="size-6" aria-hidden="true" />
            </span>
            <h3 className="text-h3 mt-5">La forma más rápida de cotizar</h3>
            <p className="mt-2 text-pizarra">Mándanos el nombre del producto o una foto de lo que buscas y te respondemos en horario de trabajo.</p>
            <p className="mt-4 font-bold text-xl [font-stretch:110%] tabular-nums">{business.phoneDisplay}</p>
            <a className="btn btn-primary w-full mt-6" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Abrir WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
