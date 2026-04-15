import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { assignDriver, fetchAllOrders, fetchDrivers } from '../lib/deliveryService'
import type { Order, Driver } from '../lib/deliveryTypes'

export default function Admin() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  useEffect(() => {
    fetchAllOrders().then(setOrders)
    fetchDrivers().then(setDrivers)
  }, [user?.id])

  const handleAssign = async (orderId: string) => {
    if (!selectedDriver) {
      setStatusMessage('Select a driver before assigning an order.')
      return
    }

    const updated = await assignDriver(orderId, selectedDriver)
    if (updated) {
      setOrders((current) => current.map((order) => (order.id === orderId ? updated : order)))
      setStatusMessage(`Order assigned to driver successfully.`)
    } else {
      setStatusMessage('Failed to assign driver. Check the console for details.')
    }
  }

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-12 text-white shadow-2xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-4 py-2 text-sm font-semibold text-sky-200 ring-1 ring-sky-400/30">
            <span className="inline-flex h-2 w-2 rounded-full bg-sky-400" />
            Admin Access
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight">Shop Management</h1>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-200">
            Welcome back, <span className="font-semibold">{user?.email}</span>. Manage orders, drivers, and delivery status here.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-2xl group-hover:bg-sky-600 group-hover:text-white transition">📋</div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Order queue</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">View live orders, confirm delivery status, and assign a driver in one place.</p>
          <p className="mt-4 text-sm font-semibold text-sky-600">{orders.length} orders loaded</p>
        </article>
        <article className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl group-hover:bg-emerald-600 group-hover:text-white transition">🚚</div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Driver dispatch</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Assign drivers to new requests and monitor their availability in the system.</p>
          <p className="mt-4 text-sm font-semibold text-emerald-600">{drivers.length} drivers registered</p>
        </article>
        <article className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl group-hover:bg-purple-600 group-hover:text-white transition">📊</div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Route logs</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Review recent delivery activity, track route updates, and verify successful drop-offs.</p>
        </article>
      </div>

      {statusMessage && (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          {statusMessage}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-semibold text-slate-900">Pending orders</h2>
          <div className="mt-4 space-y-4">
            {orders.length === 0 ? (
              <p className="text-sm text-slate-500">No orders yet. Orders will appear here after customers place them.</p>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-sm text-slate-600">{order.delivery_address}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">{order.status.replace('_', ' ')}</span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-slate-500">Total</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">${order.total.toFixed(2)}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-sm text-slate-500">Driver</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{order.assigned_driver_id ?? 'Unassigned'}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <select
                      value={selectedDriver ?? ''}
                      onChange={(event) => setSelectedDriver(event.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100 sm:w-auto"
                    >
                      <option value="">Select driver</option>
                      {drivers.map((driver) => (
                        <option key={driver.id} value={driver.id}>
                          {driver.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleAssign(order.id)}
                      className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
                    >
                      Assign driver
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Available drivers</h2>
          <div className="mt-4 space-y-3">
            {drivers.length === 0 ? (
              <p className="text-sm text-slate-500">No drivers registered yet. Add drivers in the database to dispatch orders.</p>
            ) : (
              drivers.map((driver) => (
                <div key={driver.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-slate-900">{driver.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{driver.phone ?? 'No phone saved'}</p>
                  <p className="mt-1 text-sm text-slate-500">{driver.vehicle ?? 'No vehicle info'}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
