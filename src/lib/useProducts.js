import { useEffect, useState } from 'react'
import { SUPABASE_URL, SUPABASE_KEY } from './config.js'
import { products as localProducts } from '../data/products.js'

// Lectura directa de la API REST para no cargar supabase-js en la página pública.
// Los productos locales solo se usan si la base no responde.
const ENDPOINT = `${SUPABASE_URL}/rest/v1/catalogo_publico?select=id,nombre,descripcion,categoria,palabras_clave,imagen_url&order=orden.asc`

export function useProducts() {
  const [products, setProducts] = useState(localProducts)
  useEffect(() => {
    const controller = new AbortController()
    fetch(ENDPOINT, { headers: { apikey: SUPABASE_KEY }, signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((rows) => {
        setProducts(rows.map((r) => ({
          id: r.id,
          name: r.nombre,
          category: r.categoria,
          description: r.descripcion ?? '',
          keywords: r.palabras_clave ?? '',
          image: r.imagen_url,
        })))
      })
      .catch((e) => {
        if (e.name !== 'AbortError') console.warn('No se pudo cargar el catálogo; se usan los datos locales.', e.message)
      })
    return () => controller.abort()
  }, [])
  return products
}
