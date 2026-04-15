import { useMemo } from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items, total, removeItem, updateQuantity } = useCart()

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-sky-600 to-sky-500 px-8 py-10 text-white shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="mt-3 text-lg text-sky-100">{itemCount} item{itemCount === 1 ? '' : 's'} • Total: ${total.toFixed(2)}</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <div className="text-5xl mb-4">🛒</div>
          <p className="text-slate-900 font-semibold text-lg">Your cart is empty</p>
          <p className="text-sm text-slate-600 mt-2">Visit the menu to add your favorite beverages.</p>
          <Link to="/menu" className="mt-6 inline-flex items-center justify-center rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white hover:bg-sky-500 transition">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            {items.map((item) => (
              <div key={item.product.id} className="flex flex-col gap-4 rounded-xl border border-slate-100 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4 items-start sm:items-center flex-1">
                  <img src={item.product.image} alt={item.product.name} className="h-16 w-16 rounded-lg object-cover shadow-sm" />
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-slate-900">{item.product.name}</h2>
                    <p className="mt-1 text-sm text-slate-600">{item.product.description}</p>
                    <p className="mt-2 text-lg font-bold text-sky-600">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:items-end">
                  <div className="flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-2 shadow-sm">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="rounded-full bg-slate-100 p-1 text-slate-700 hover:bg-slate-200 transition font-semibold"
                    >
                      −
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="rounded-full bg-slate-100 p-1 text-slate-700 hover:bg-slate-200 transition font-semibold"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-sm text-slate-500 transition hover:text-red-600 font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-200">
              <p className="text-sm font-medium text-slate-600">Subtotal</p>
              <p className="text-2xl font-bold text-slate-900">${total.toFixed(2)}</p>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Delivery fees will be calculated at checkout based on your address.
            </p>
            <Link to="/delivery" className="mt-6 block w-full rounded-full bg-sky-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-sky-500 transition">
              Proceed to delivery
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}
