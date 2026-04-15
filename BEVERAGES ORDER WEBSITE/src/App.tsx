import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Delivery from './pages/Delivery'
import Tracking from './pages/Tracking'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'
import { hasSupabaseConfig } from './lib/supabaseClient'

function App() {
  if (!hasSupabaseConfig) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-rose-200 bg-white p-10 shadow-sm">
            <h1 className="text-3xl font-semibold text-slate-900">Supabase is not configured</h1>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              The app is missing required Supabase credentials. Please create a <code className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700">.env</code> file with:
            </p>
            <div className="mt-6 space-y-2 rounded-3xl bg-slate-50 p-4 text-left text-sm text-slate-700">
              <p><span className="font-semibold">VITE_SUPABASE_URL</span>=your-project.supabase.co</p>
              <p><span className="font-semibold">VITE_SUPABASE_ANON_KEY</span>=your-anon-key</p>
            </div>
            <p className="mt-4 text-sm text-slate-500">Then restart the dev server.</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <BrowserRouter>
        <NavBar />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/delivery" element={<ProtectedRoute><Delivery /></ProtectedRoute>} />
            <Route path="/tracking" element={<ProtectedRoute><Tracking /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}

export default App
