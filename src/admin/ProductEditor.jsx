import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { categories } from '../data/products.js'

const field = 'mt-1 w-full min-h-11 rounded-control border border-linea bg-white px-3 text-grafito'
const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

export default function ProductEditor({ product, onClose, onSaved }) {
  const isNew = !product
  const [f, setF] = useState({
    nombre: product?.nombre ?? '',
    categoria: product?.categoria ?? 'cubetas',
    descripcion: product?.descripcion ?? '',
    palabras_clave: product?.palabras_clave ?? '',
    precio_venta: product?.precio_venta ?? '',
    costo_compra: product?.costo_compra ?? '',
    stock: product?.stock ?? 0,
    orden: product?.orden ?? 0,
    activo: product?.activo ?? true,
    imagen_url: product?.imagen_url ?? '',
  })
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmDel, setConfirmDel] = useState(false)
  const dialogRef = useRef(null)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  useEffect(() => {
    const prev = document.activeElement
    const d = dialogRef.current
    d.querySelector('input,select,textarea,button')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab') return
      const els = [...d.querySelectorAll('button,input,select,textarea,a[href]')].filter((x) => !x.disabled && x.offsetParent !== null)
      if (!els.length) return
      const first = els[0], last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  const upload = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const ext = TYPES[file.type]
    if (!ext) { setErrors((s) => ({ ...s, imagen: 'Usa una imagen JPG, PNG o WebP.' })); return }
    if (file.size > 2 * 1024 * 1024) { setErrors((s) => ({ ...s, imagen: 'La imagen no puede pesar más de 2 MB.' })); return }
    setBusy(true)
    const path = `${crypto.randomUUID()}.${ext}`
    const { error } = await supabase.storage.from('productos').upload(path, file, { contentType: file.type })
    setBusy(false)
    if (error) { setErrors((s) => ({ ...s, imagen: 'No se pudo subir la imagen: ' + error.message })); return }
    const { data } = supabase.storage.from('productos').getPublicUrl(path)
    setF((s) => ({ ...s, imagen_url: data.publicUrl }))
    setErrors((s) => ({ ...s, imagen: undefined }))
  }

  const validate = () => {
    const er = {}
    if (!f.nombre.trim()) er.nombre = 'El nombre es obligatorio.'
    const pv = Number(f.precio_venta), cc = Number(f.costo_compra)
    if (f.precio_venta === '' || !Number.isFinite(pv) || pv < 0) er.precio_venta = 'Escribe un precio de venta válido (0 o más).'
    if (f.costo_compra === '' || !Number.isFinite(cc) || cc < 0) er.costo_compra = 'Escribe un costo válido (0 o más).'
    if (!Number.isInteger(Number(f.stock)) || Number(f.stock) < 0) er.stock = 'El stock debe ser un número entero de 0 o más.'
    if (!Number.isInteger(Number(f.orden))) er.orden = 'El orden debe ser un número entero.'
    return er
  }

  const save = async (e) => {
    e.preventDefault()
    setMsg('')
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return
    setBusy(true)
    const row = {
      nombre: f.nombre.trim(), categoria: f.categoria, descripcion: f.descripcion.trim(),
      palabras_clave: f.palabras_clave.trim(), imagen_url: f.imagen_url || null,
      precio_venta: Number(f.precio_venta), costo_compra: Number(f.costo_compra),
      stock: Number(f.stock), orden: Number(f.orden), activo: f.activo,
    }
    const q = isNew ? supabase.from('productos').insert(row) : supabase.from('productos').update(row).eq('id', product.id)
    const { error } = await q
    setBusy(false)
    if (error) setMsg('No se pudo guardar: ' + error.message)
    else onSaved('Producto guardado')
  }

  const remove = async () => {
    setBusy(true)
    const { error } = await supabase.from('productos').delete().eq('id', product.id)
    setBusy(false)
    if (error) {
      setConfirmDel(false)
      setMsg(error.code === '23503' || /foreign key|violates/i.test(error.message)
        ? 'Este producto tiene ventas registradas. Desactívalo en lugar de borrarlo.'
        : 'No se pudo eliminar: ' + error.message)
    } else onSaved('Producto eliminado')
  }

  const Err = ({ k }) => (errors[k] ? <span className="block mt-1 text-xs text-rojo-oscuro" role="alert">{errors[k]}</span> : null)

  return (
    <div className="modal-backdrop fixed inset-0 z-50 flex justify-end bg-grafito/50" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="ed-title" className="modal-panel bg-white w-full max-w-lg h-full overflow-y-auto shadow-float">
        <form onSubmit={save} noValidate className="p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <h2 id="ed-title" className="text-h3 mr-auto">{isNew ? 'Nuevo producto' : 'Editar producto'}</h2>
            <button type="button" onClick={onClose} className="btn btn-secondary !min-h-10 !px-4">Cerrar</button>
          </div>

          <label className="block mt-5 text-sm font-semibold">Nombre *
            <input value={f.nombre} onChange={set('nombre')} className={field} aria-invalid={!!errors.nombre} /><Err k="nombre" />
          </label>
          <label className="block mt-4 text-sm font-semibold">Categoría
            <select value={f.categoria} onChange={set('categoria')} className={field}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label className="block mt-4 text-sm font-semibold">Descripción
            <textarea value={f.descripcion} onChange={set('descripcion')} rows={3} className={field + ' py-2'} />
          </label>
          <label className="block mt-4 text-sm font-semibold">Palabras clave
            <input value={f.palabras_clave} onChange={set('palabras_clave')} className={field} placeholder="balde, tina…" />
          </label>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <label className="block text-sm font-semibold">Precio de venta (RD$) *
              <input type="number" inputMode="decimal" min="0" step="0.01" value={f.precio_venta} onChange={set('precio_venta')} className={field} /><Err k="precio_venta" />
            </label>
            <label className="block text-sm font-semibold">Costo de compra (RD$) *
              <input type="number" inputMode="decimal" min="0" step="0.01" value={f.costo_compra} onChange={set('costo_compra')} className={field} /><Err k="costo_compra" />
            </label>
            <label className="block text-sm font-semibold">Stock
              <input type="number" min="0" step="1" value={f.stock} onChange={set('stock')} className={field} /><Err k="stock" />
            </label>
            <label className="block text-sm font-semibold">Orden
              <input type="number" step="1" value={f.orden} onChange={set('orden')} className={field} /><Err k="orden" />
            </label>
          </div>

          <label className="mt-4 flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={f.activo} onChange={set('activo')} className="size-5 accent-rojo" /> Activo (visible en el catálogo)
          </label>

          <div className="mt-5">
            <span className="text-sm font-semibold">Imagen</span>
            <div className="mt-2 flex items-center gap-4">
              <img src={f.imagen_url || '/favicon.svg'} alt="Vista previa del producto" className="size-24 rounded-control object-cover bg-niebla" />
              <div>
                <input id="ed-img" type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} className="sr-only" />
                <label htmlFor="ed-img" className="btn btn-secondary !min-h-10 !px-4 cursor-pointer">Subir imagen</label>
                {f.imagen_url && <button type="button" className="ml-2 text-sm underline text-pizarra" onClick={() => setF((s) => ({ ...s, imagen_url: '' }))}>Quitar</button>}
                <p className="mt-1 text-xs text-pizarra">JPG, PNG o WebP, máximo 2 MB.</p>
              </div>
            </div>
            <Err k="imagen" />
          </div>

          {msg && <p role="alert" className="mt-4 text-sm text-rojo-oscuro bg-rojo-suave rounded-control px-3 py-2">{msg}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" disabled={busy} className="btn btn-primary disabled:opacity-60">{busy ? 'Guardando…' : 'Guardar producto'}</button>
            {!isNew && !confirmDel && <button type="button" onClick={() => setConfirmDel(true)} className="btn btn-outline ml-auto">Eliminar</button>}
          </div>
          {confirmDel && (
            <div className="mt-4 rounded-control border border-rojo bg-rojo-suave p-4" role="alertdialog" aria-label="Confirmar eliminación">
              <p className="text-sm font-semibold">¿Eliminar “{product.nombre}”? Esta acción no se puede deshacer.</p>
              <div className="mt-3 flex gap-2">
                <button type="button" disabled={busy} onClick={remove} className="btn btn-primary !min-h-10">Sí, eliminar</button>
                <button type="button" onClick={() => setConfirmDel(false)} className="btn btn-secondary !min-h-10">Cancelar</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
