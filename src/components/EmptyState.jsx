import { SearchX, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/business.js'

export default function EmptyState({ query, categoryLabel, onShowAll, onClear }) {
  const q = query.trim()
  const hasQuery = q.length > 0
  const title = hasQuery
    ? `No encontramos «${q}»${categoryLabel ? ` en ${categoryLabel}` : ''}`
    : 'No hay productos en esta categoría'

  return (
    <div className="pop-in mt-8 rounded-card bg-white border border-dashed border-linea px-6 py-12 text-center">
      <SearchX className="size-10 text-pizarra mx-auto" aria-hidden="true" />
      <h3 className="text-h3 mt-4">{title}</h3>
      <p className="mt-2 text-pizarra max-w-[52ch] mx-auto">
        Revisa cómo lo escribiste o prueba con una palabra más general, como «cubeta» o «silla». Si no lo ves en el catálogo, pregúntanos: puede que lo tengamos en el local.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        {hasQuery ? (
          <>
            {categoryLabel ? (
              <button type="button" className="btn btn-secondary" onClick={onShowAll}>Buscar en todas las categorías</button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={onClear}>Borrar búsqueda</button>
            )}
            <a className="btn btn-primary" href={whatsappLink(`Hola, busco "${q}". ¿Lo tienen disponible?`)} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              Preguntar por WhatsApp
            </a>
          </>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={onShowAll}>Ver todos los productos</button>
        )}
      </div>
    </div>
  )
}
