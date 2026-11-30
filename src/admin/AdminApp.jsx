import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import Logo from '../components/Logo.jsx'
import Login from './Login.jsx'
import ProductList from './ProductList.jsx'

const isAdmin = (session) => session?.user?.app_metadata?.role === 'admin'

export default function AdminApp() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session ?? null))
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  const signOut = () => supabase.auth.signOut()

  if (session === undefined) {
    return <p className="p-8 text-pizarra" role="status">Cargando…</p>
  }
  if (!session) return <Login />
  if (!isAdmin(session)) {
    return (
      <main className="min-h-screen grid place-items-center px-4">
        <div className="w-full max-w-md bg-white rounded-card shadow-card p-6 text-center">
          <p role="alert" className="font-semibold">Esta cuenta no tiene permiso de administrador.</p>
          <button type="button" onClick={signOut} className="btn btn-secondary mt-5">Cerrar sesión</button>
        </div>
      </main>
    )
  }
  return (
    <>
      <header className="bg-white border-b border-linea">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 py-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Logo />
          <span className="text-xs font-bold uppercase tracking-wider bg-grafito text-white rounded-full px-3 py-1">Modo desarrollador</span>
          <nav className="ml-auto flex items-center gap-2" aria-label="Administración">
            <a href="/" className="btn btn-secondary !min-h-10 !px-4">Ver catálogo</a>
            <button type="button" onClick={signOut} className="btn btn-secondary !min-h-10 !px-4">Cerrar sesión</button>
          </nav>
        </div>
      </header>
      <ProductList />
    </>
  )
}
