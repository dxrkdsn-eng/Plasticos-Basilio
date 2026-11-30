export default function CategoryFilter({ categories, active, counts, onSelect }) {
  const chips = [{ id: 'todos', label: 'Todos' }, ...categories]
  return (
    <div role="group" aria-label="Filtrar por categoría" className="mt-4 -mx-5 px-5 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap pb-1">
      {chips.map((c) => {
        const isActive = active === c.id
        const n = counts[c.id] ?? 0
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(c.id)}
            className={`shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-full text-sm font-semibold border transition-colors duration-200 ${
              isActive
                ? 'bg-grafito border-grafito text-white'
                : `bg-white border-linea hover:border-grafito/40 ${n === 0 ? 'text-pizarra/70' : 'text-grafito'}`
            }`}
          >
            {c.label}
            <span className="text-xs tabular-nums opacity-70">{n}</span>
          </button>
        )
      })}
    </div>
  )
}
