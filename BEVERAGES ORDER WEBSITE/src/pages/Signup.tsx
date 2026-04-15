import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    const { error } = await signUp(email, password)
    setLoading(false)

    if (error) {
      const errorMsg = error.message.toLowerCase()
      if (errorMsg.includes('too many requests') || errorMsg.includes('rate limit')) {
        setError('Too many signup attempts. Please try again in a few minutes.')
      } else if (errorMsg.includes('already registered')) {
        setError('This email is already registered. Try logging in instead.')
      } else {
        setError(error.message)
      }
      return
    }
    setSuccess('Account created! Check your email for a confirmation link.')
    setTimeout(() => navigate('/'), 2000)
  }

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] items-center">
        <div className="hidden lg:block space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-semibold text-slate-900">Join us today</h2>
            <p className="text-lg text-slate-600">Create an account to start ordering your favorite beverages with one click.</p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">✓</span>
              Save your favorite drinks
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">✓</span>
              Track your orders
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">✓</span>
              Faster checkout
            </li>
            <li className="flex items-center gap-3 text-sm text-slate-600">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">✓</span>
              Exclusive deals
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <div className="space-y-2 mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
            <p className="text-sm text-slate-600">Sign up to start ordering premium beverages</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
                <p className="text-sm font-medium text-rose-900">{error}</p>
              </div>
            )}
            {success && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                <p className="text-sm font-medium text-emerald-900">{success}</p>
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
                minLength={6}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
              <p className="text-xs text-slate-500">At least 6 characters</p>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-900">Confirm password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-6">
            <p className="text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-sky-600 hover:text-sky-500">
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
