import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-2xl text-center space-y-8">
        <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-rose-100 text-5xl">
          ☕
        </div>
        
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">Page not found</p>
          <h1 className="text-6xl font-bold text-slate-900">404</h1>
          <p className="text-xl text-slate-600">This beverage seems to be out of stock</p>
        </div>

        <p className="text-sm leading-7 text-slate-600 max-w-md mx-auto">
          The page you're looking for doesn't exist. It might have been moved or removed. Use the links below to get back on track.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-4">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 active:scale-95">
            Return home
          </Link>
          <Link to="/menu" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
            View menu
          </Link>
        </div>
      </div>
    </section>
  )
}
