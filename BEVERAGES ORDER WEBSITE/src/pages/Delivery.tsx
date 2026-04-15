import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder, fetchProfile, upsertProfile } from '../lib/deliveryService'
import type { Order } from '../lib/deliveryTypes'

export default function Delivery() {
  const { user } = useAuth()
  const { items, total, clearCart } = useCart()
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [stateValue, setStateValue] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [country, setCountry] = useState('')
  const [order, setOrder] = useState<Order | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasItems = items.length > 0

  useEffect(() => {
    if (!user) return
    fetchProfile(user.id).then((profile) => {
      if (!profile) return
      setAddress(profile.delivery_address ?? '')
      setPhone(profile.phone ?? '')
      setCity(profile.city ?? '')
      setStateValue(profile.state ?? '')
      setPostalCode(profile.postal_code ?? '')
      setCountry(profile.country ?? '')
    })
  }, [user])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!hasItems || !address || !phone || !user) return

    setSubmitting(true)
    setError(null)

    try {
      await upsertProfile({
        user_id: user.id,
        delivery_address: address,
        phone,
        city,
        state: stateValue,
        postal_code: postalCode,
        country,
      })

      const createdOrder = await createOrder(user.id, {
        delivery_address: address,
        phone,
        city,
        state: stateValue,
        postal_code: postalCode,
        country,
      },
      items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        unit_price: item.product.price,
        quantity: item.quantity,
      })))

      if (!createdOrder) {
        setError('Unable to place the order. Please try again.')
        return
      }

      setOrder(createdOrder)
      clearCart()
    } catch (err) {
      console.error(err)
      setError('Something went wrong while placing your order.')
    } finally {
      setSubmitting(false)
    }
  }

  if (order) {
    return (
      <section className="space-y-10 py-10 animate-fade-in-up">
        <div className="rounded-[1.75rem] bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 p-12 text-center shadow-lg">
          <div className="text-6xl mb-4 animate-bounce">✓</div>
          <h2 className="text-4xl font-bold text-emerald-900">Order placed successfully!</h2>
          <p className="mt-4 text-lg leading-7 text-emerald-800">
            Your drinks are on the way. We saved your delivery details for faster checkout next time.
          </p>
          <div className="mt-8 space-y-2 text-sm text-emerald-700">
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Delivery Address:</strong> {order.delivery_address}</p>
            <p><strong>Contact:</strong> {order.phone}</p>
            <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/tracking" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">
              Track order
            </Link>
            <Link to="/" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-900 hover:border-slate-400 transition">
              Return home
            </Link>
          </div>
        </div>
      </section>
    )
  }

  if (!hasItems) {
    return (
      <section className="space-y-10 py-10 animate-fade-in-up">
        <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <div className="text-5xl mb-4">🚚</div>
          <p className="text-slate-900 font-semibold text-lg">No items to deliver</p>
          <p className="text-sm text-slate-600 mt-2">Add drinks from the menu before proceeding to checkout.</p>
          <Link to="/menu" className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white hover:bg-sky-500 transition">
            Back to menu
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-emerald-600 to-emerald-500 px-8 py-10 text-white shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">Delivery Details</h1>
          <p className="mt-3 text-lg text-emerald-100">Complete your order and specify where we should deliver your drinks.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <form onSubmit={handleSubmit} className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Delivery address</label>
            <textarea
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="123 Main Street, Apt 4B"
              required
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            <p className="mt-1 text-xs text-slate-500">Include apartment or suite number if applicable.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">City</label>
              <input
                type="text"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">State</label>
              <input
                type="text"
                value={stateValue}
                onChange={(event) => setStateValue(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Postal code</label>
              <input
                type="text"
                value={postalCode}
                onChange={(event) => setPostalCode(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Country</label>
              <input
                type="text"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Phone number</label>
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="(555) 123-4567"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            <p className="mt-1 text-xs text-slate-500">Our driver will call if there are any issues.</p>
          </div>

          {error && <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-700">{error}</div>}

          <button
            type="submit"
            disabled={!hasItems || !address || !phone || submitting}
            className="w-full rounded-full bg-emerald-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {submitting ? 'Placing order...' : `Complete order • $${total.toFixed(2)}`}
          </button>
        </form>

        <aside className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Order summary</h2>
          <div className="space-y-3 border-b border-slate-200 pb-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-600">{item.quantity}× {item.product.name}</span>
                <strong className="text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="text-slate-900 font-semibold">${total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Delivery fee</span>
              <span className="text-slate-900 font-semibold">Free</span>
            </div>
            <div className="flex items-center justify-between text-base pt-2 border-t border-slate-200 font-bold">
              <span>Total</span>
              <span className="text-emerald-600">${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
