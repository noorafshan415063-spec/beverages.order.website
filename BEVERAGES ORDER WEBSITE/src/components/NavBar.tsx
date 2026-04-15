import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'text-sky-600 border-b-2 border-sky-500 pb-1 transition-colors duration-200'
    : 'text-slate-600 hover:text-sky-600 transition-colors duration-200 relative group'

export default function NavBar() {
  const { user, isAdmin, signOut } = useAuth()
  const { count } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-sm animate-fade-in-up">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3 text-xl font-semibold text-slate-900 hover:text-sky-600 transition-colors duration-200">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-600 text-sm font-bold text-white shadow-lg shadow-sky-600/20">
            B
          </span>
          Beverage Bar
        </NavLink>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Menu
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            <span className="relative">
              Cart
              {count > 0 && (
                <span className="absolute -top-2 -right-3 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
          </NavLink>
          <NavLink to="/delivery" className={navLinkClass}>
            Delivery
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
          </NavLink>
          <NavLink to="/tracking" className={navLinkClass}>
            Track
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-600 group-hover:w-full transition-all duration-300" />
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 sm:inline-block">
                {user.email}
              </span>
              <button
                onClick={signOut}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white transition-all duration-200 hover:bg-slate-800 hover:shadow-lg active:scale-95"
              >
                Sign out
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <NavLink
                to="/login"
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition-all duration-200 hover:border-sky-400 hover:shadow-sm active:scale-95"
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="rounded-full bg-sky-600 px-4 py-2 text-sm text-white transition-all duration-200 hover:bg-sky-500 hover:shadow-lg active:scale-95"
              >
                Sign up
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
