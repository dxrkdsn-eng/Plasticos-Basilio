import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { categories, categoryLabel } from '../data/products.js'
import ProductEditor from './ProductEditor.jsx'

export const money = new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP' })

const norm = (s) => (s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

function Margin({ p }) {
  const m = Number(p.precio_venta) - Number(p.costo_compra)
  const pct = Number(p.precio_venta) > 0 ? (m / Number(p.precio_venta)) * 100 : 0
  return <span className={m < 0 ? 'text-rojo-oscuro font-semibold' : ''}>{money.format(m)} ({pct.toFixed(0)}%)</span>
}

export default function ProductList() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('todos')
  const [editing, setEditing] = useState(null) // null | 'new' | row
  const [notice, setNotice] = useState('')

  const load = useCallback(async () => {
    const { data, error: err } = await supabase.from('productos').select('*').order('orden', { ascending: true })
    if (err) setError('No se pudieron cargar los productos: ' + err.message)
    else { setError(''); setRows(data) }
    setLoading(false)
  }, [])
  useEffect(() => { load() }, [load])
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(t)
  }, [notice])

  const visible = useMemo(() => rows.filter((p) =>
    (category === 'todos' || p.categoria === category) &&
    norm(`${p.nombre} ${p.palabras_clave ?? ''}`).includes(norm(query.trim()))), [rows, query, category])

  const toggle = async (p) => {
    const next = !p.activo
    setRows((rs) => rs.map((r) => (r.id === p.id ? { ...r, activo: next } : r)))
    const { error: err } = await supabase.from('productos').update({ activo: next }).eq('id', p.id)
    if (err) {
      setRows((rs) => rs.map((r) => (r.id === p.id ? { ...r, activo: p.activo } : r)))
      setNotice('No se pudo cambiar el estado: ' + err.message)
    }
  }

  const onSaved = (msg) => { setEditing(null); setNotice(msg); load() }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-8 py-6">
      <div className="flex flex-wrap items-end gap-3">
        <h1 className="text-h3 mr-auto">Productos <span className="text-pizarra font-normal text-base">({visible.length} de {rows.length})</span></h1>
        <button type="button" className="btn btn-primary" onClick={() => setEditing('new')}>Nuevo producto</button>
      </div>

      <div className="mt-4 grid sm:grid-cols-[1fr_14rem] gap-3">
        <label className="sr-only" htmlFor="adm-q">Buscar producto</label>
        <input id="adm-q" type="search" placeholder="Buscar por nombre o palabra clave" value={query} onChange={(e) => setQuery(e.target.value)}
          className="min-h-12 rounded-control border border-linea bg-white px-3" />
        <label className="sr-only" htmlFor="adm-c">Categoría</label>
        <select id="adm-c" value={category} onChange={(e) => setCategory(e.target.value)} className="min-h-12 rounded-control border border-linea bg-white px-3">
          <option value="todos">Todas las categorías</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      {notice && <p role="status" className="notice mt-4 rounded-control bg-grafito text-white px-4 py-3 text-sm">{notice}</p>}
      {error && <p role="alert" className="mt-4 rounded-control bg-rojo-suave text-rojo-oscuro px-4 py-3 text-sm">{error}</p>}
      {loading && <p className="mt-6 text-pizarra" role="status">Cargando productos…</p>}
      {!loading && !error && visible.length === 0 && <p className="mt-6 text-pizarra">No hay productos que coincidan.</p>}

      <ul className="mt-5 bg-white rounded-card shadow-card divide-y divide-linea">
        {visible.length > 0 && (
          <li aria-hidden="true" className="hidden md:grid grid-cols-[3rem_1fr_7rem_7rem_7rem_9rem_4rem_5.5rem_5rem] gap-3 px-4 py-2 text-xs font-bold uppercase tracking-wide text-pizarra">
            <span /><span>Nombre</span><span>Categoría</span><span>Venta</span><span>Costo</span><span>Margen</span><span>Stock</span><span>Activo</span><span />
          </li>
        )}
        {visible.map((p) => (
          <li key={p.id} className={`px-4 py-3 grid gap-x-3 gap-y-1 items-center grid-cols-[3rem_1fr_auto] md:grid-cols-[3rem_1fr_7rem_7rem_7rem_9rem_4rem_5.5rem_5rem] ${p.activo ? '' : 'opacity-60'} transition duration-200 hover:bg-niebla/70`}>
            <img src={p.imagen_url || '/favicon.svg'} alt="" className="size-12 rounded-control object-cover bg-niebla row-span-2 md:row-span-1" />
            <span className="font-semibold min-w-0 break-words">{p.nombre}</span>
            <label className="inline-flex items-center gap-2 text-sm justify-self-end md:order-8">
              <input type="checkbox" role="switch" checked={p.activo} onChange={() => toggle(p)} className="switch" aria-label={`Activo: ${p.nombre}`} />
              <span className="md:sr-only">Activo</span>
            </label>
            <span className="text-sm text-pizarra col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-3">{categoryLabel(p.categoria)}</span>
            <span className="text-sm col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-4"><span className="md:hidden text-pizarra">Venta: </span>{money.format(p.precio_venta)}</span>
            <span className="text-sm col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-5"><span className="md:hidden text-pizarra">Costo: </span>{money.format(p.costo_compra)}</span>
            <span className="text-sm col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-6"><span className="md:hidden text-pizarra">Margen: </span><Margin p={p} /></span>
            <span className="text-sm col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-7"><span className="md:hidden text-pizarra">Stock: </span>{p.stock}</span>
            <button type="button" onClick={() => setEditing(p)} className="btn btn-outline !min-h-10 !px-4 col-start-2 col-span-2 md:col-span-1 md:col-start-auto md:order-9 justify-self-start">Editar</button>
          </li>
        ))}
      </ul>

      {editing && <ProductEditor product={editing === 'new' ? null : editing} onClose={() => setEditing(null)} onSaved={onSaved} />}
    </main>
  )
}
