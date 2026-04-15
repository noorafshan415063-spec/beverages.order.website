import { useState, type FormEvent } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: Location })?.from?.pathname ?? '/'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      const errorMsg = error.message.toLowerCase()
      if (errorMsg.includes('too many requests') || errorMsg.includes('rate limit')) {
        setError('Too many login attempts. Please try again in a few minutes.')
      } else if (errorMsg.includes('invalid credentials') || errorMsg.includes('sign in with password')) {
        setError('Email or password is incorrect. Please try again.')
      } else {
        setError(error.message)
      }
      return
    }
    navigate(from, { replace: true })
  }

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] items-center">
        <div className="hidden lg:block space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-semibold text-slate-900">Welcome back</h2>
            <p className="text-lg text-slate-600">Sign in to your account to access your cart, saved orders, and delivery options.</p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-600">✓</span>
              Fast secure sign in
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-600">✓</span>
              Save your favorite drinks
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-600">✓</span>
              Quick checkout experience
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Sign in</h1>
            <p className="text-sm text-slate-600">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
                <p className="text-sm font-medium text-rose-900">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-900">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-900">Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-6">
            <p className="text-center text-sm text-slate-600">
              Don't have an account?{' '}
              <Link to="/signup" className="font-semibold text-sky-600 hover:text-sky-500">
                Create one for free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
