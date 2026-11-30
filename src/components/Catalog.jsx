import { useMemo, useState } from 'react'
import SearchBox from './SearchBox.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import ProductCard from './ProductCard.jsx'
import EmptyState from './EmptyState.jsx'
import { categories, categoryLabel } from '../data/products.js'

const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

const matchesQuery = (p, q) => {
  const tokens = normalize(q).trim().split(/\s+/).filter(Boolean)
  if (!tokens.length) return true
  const hay = normalize(`${p.name} ${categoryLabel(p.category)} ${p.description} ${p.keywords ?? ''}`)
  return tokens.every((t) => hay.includes(t))
}

export default function Catalog({ products }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('todos')

  const matchingQuery = useMemo(() => products.filter((p) => matchesQuery(p, query)), [products, query])
  const counts = useMemo(() => {
    const c = { todos: matchingQuery.length }
    categories.forEach((cat) => { c[cat.id] = matchingQuery.filter((p) => p.category === cat.id).length })
    return c
  }, [matchingQuery])
  const visible = category === 'todos' ? matchingQuery : matchingQuery.filter((p) => p.category === category)
  const activeLabel = category === 'todos' ? null : categoryLabel(category)

  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="bg-niebla py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="catalogo-titulo" className="text-h2">Catálogo</h2>
        <p className="mt-4 text-pizarra max-w-[62ch]">
          Busca por nombre o filtra por categoría. Toca «Consultar precio» y te respondemos por WhatsApp con precio, colores y existencias.
        </p>
        <SearchBox value={query} onChange={setQuery} />
        <CategoryFilter categories={categories} active={category} counts={counts} onSelect={setCategory} />
        <p aria-live="polite" className="mt-4 text-sm text-pizarra">
          <span key={`${category}-${visible.length}`} className="count-fade inline-block">
            Mostrando {visible.length} de {products.length} productos{activeLabel ? ` en ${activeLabel}` : ''}
          </span>
        </p>

        {visible.length > 0 ? (
          <ul role="list" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5 lg:gap-6">
            {visible.map((p, i) => (
              <li key={`${category}-${p.id}`} className="rise-card" style={{ '--i': Math.min(i, 11) }}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState query={query} categoryLabel={activeLabel} onShowAll={() => setCategory('todos')} onClear={() => setQuery('')} />
        )}
      </div>
    </section>
  )
}
