import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
import Logo from '../components/Logo.jsx'

const field = 'mt-1 w-full min-h-12 rounded-control border border-linea bg-white px-3 text-grafito'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) { setError('Escribe tu correo y tu contraseña.'); return }
    setBusy(true)
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (err) {
        setError(/invalid login|credentials/i.test(err.message)
          ? 'Correo o contraseña incorrectos.'
          : /email not confirmed/i.test(err.message)
            ? 'Debes confirmar tu correo antes de entrar.'
            : /rate|too many/i.test(err.message)
              ? 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'
              : 'No se pudo iniciar sesión. Revisa tu conexión e inténtalo de nuevo.')
      }
    } catch {
      setError('No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="min-h-screen grid place-items-center px-4 py-10">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-card shadow-card p-6 sm:p-8" noValidate>
        <Logo />
        <h1 className="mt-6 text-h3">Modo desarrollador</h1>
        <p className="mt-1 text-sm text-pizarra">Acceso solo para administradores.</p>
        <label className="block mt-6 text-sm font-semibold">
          Correo
          <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
        </label>
        <label className="block mt-4 text-sm font-semibold">
          Contraseña
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
        </label>
        {error && <p role="alert" className="mt-4 text-sm text-rojo-oscuro bg-rojo-suave rounded-control px-3 py-2">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full mt-6 disabled:opacity-60">
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
        <a href="/" className="block mt-4 text-center text-sm text-pizarra underline">Volver al catálogo</a>
      </form>
    </main>
  )
}
