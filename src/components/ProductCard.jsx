import { useEffect, useRef, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { categoryLabel } from '../data/products.js'
import { productWhatsappLink } from '../data/business.js'

export default function ProductCard({ product }) {
  const { name, category, description, image } = product
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const el = imgRef.current
    if (el && el.complete && el.naturalWidth > 0) setLoaded(true)
  }, [image])
  return (
    <article className="group h-full bg-white rounded-card shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition duration-200 p-3 grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 sm:flex sm:flex-col sm:p-4">
      <div className={`relative bg-niebla rounded-inner aspect-square grid place-items-center overflow-hidden ${loaded ? '' : 'skeleton'}`}>
        <img
          ref={imgRef}
          src={image}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          alt={name}
          width="240"
          height="240"
          loading="lazy"
          decoding="async"
          className={`relative z-[1] w-full h-full object-contain p-2 sm:p-6 transition-[opacity,scale] duration-300 ease-out group-hover:scale-[1.03] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      <div className="min-w-0 flex flex-col sm:flex-1 sm:mt-4">
        <p className="text-[0.8125rem] font-semibold text-pizarra">{categoryLabel(category)}</p>
        <h3 className="mt-1 text-[1.0625rem] font-bold leading-tight text-balance [font-stretch:104%]">{name}</h3>
        <p className="mt-1.5 text-sm text-pizarra line-clamp-2">{description}</p>
      </div>
      <a
        className="btn btn-outline col-span-2 sm:col-span-1 w-full sm:mt-4"
        href={productWhatsappLink(name)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar precio de ${name} por WhatsApp`}
      >
        <MessageCircle size={18} aria-hidden="true" />
        Consultar precio
      </a>
    </article>
  )
}
