import { useRef } from 'react'
import { Search, X } from 'lucide-react'

export default function SearchBox({ value, onChange }) {
  const inputRef = useRef(null)
  return (
    <div className="relative mt-8 max-w-md">
      <label htmlFor="buscar" className="sr-only">Buscar productos</label>
      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-5 text-pizarra" aria-hidden="true" />
      <input
        ref={inputRef}
        id="buscar"
        type="search"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape') onChange('') }}
        placeholder="Buscar cubeta, silla, zafacón…"
        className="w-full h-12 rounded-control bg-white border border-linea pl-12 pr-12 text-base placeholder:text-pizarra/80 focus:border-grafito [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          aria-label="Borrar búsqueda"
          onClick={() => { onChange(''); inputRef.current?.focus() }}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 size-9 grid place-items-center rounded-full text-pizarra hover:bg-niebla"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
