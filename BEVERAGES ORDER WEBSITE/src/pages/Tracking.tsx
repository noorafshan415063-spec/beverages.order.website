import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { fetchOrders, fetchDeliveryLogs, fetchTrackingPoints } from '../lib/deliveryService'
import type { Order, DeliveryLog, TrackingPoint } from '../lib/deliveryTypes'

export default function Tracking() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [logs, setLogs] = useState<DeliveryLog[]>([])
  const [points, setPoints] = useState<TrackingPoint[]>([])
  const [searchParams] = useSearchParams()

  useEffect(() => {
    if (!user) return
    fetchOrders(user.id).then((data) => {
      setOrders(data)
      const orderId = searchParams.get('orderId')
      if (orderId) {
        setSelectedOrder(data.find((order) => order.id === orderId) ?? null)
      } else if (data.length > 0) {
        setSelectedOrder(data[0])
      }
    })
  }, [user, searchParams])

  useEffect(() => {
    if (!selectedOrder) return
    fetchDeliveryLogs(selectedOrder.id).then(setLogs)
    fetchTrackingPoints(selectedOrder.id).then(setPoints)
  }, [selectedOrder])

  const mapUrl = useMemo(() => {
    if (points.length === 0) return ''
    const latitudes = points.map((point) => point.lat)
    const longitudes = points.map((point) => point.lng)
    const minLat = Math.min(...latitudes)
    const maxLat = Math.max(...latitudes)
    const minLng = Math.min(...longitudes)
    const maxLng = Math.max(...longitudes)
    const padding = 0.01
    const bbox = [minLng - padding, minLat - padding, maxLng + padding, maxLat + padding]
    const marker = `${points[points.length - 1].lat}%2C${points[points.length - 1].lng}`
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.join('%2C')}&layer=mapnik&marker=${marker}`
  }, [points])

  return (
    <section className="space-y-10 py-10 animate-fade-in-up">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 px-8 py-12 text-white shadow-2xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">Order tracking</h1>
          <p className="mt-3 text-lg text-slate-200">View delivery timelines, route points, and driver updates for your current orders.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Select an order</h2>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
              {orders.length} order{orders.length === 1 ? '' : 's'} found
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
              No orders found. Place an order first on the <Link to="/delivery" className="font-semibold text-sky-600">Delivery page</Link>.
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full rounded-3xl border px-5 py-4 text-left transition ${selectedOrder?.id === order.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-sm text-slate-500">{order.status.replace('_', ' ')}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">${order.total.toFixed(2)}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
          {selectedOrder ? (
            <>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <p className="text-sm text-slate-500">Tracking order</p>
                  <h2 className="text-2xl font-semibold text-slate-900">#{selectedOrder.id.slice(0, 8)}</h2>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{selectedOrder.status.replace('_', ' ')}</span>
              </div>

              {mapUrl ? (
                <div className="overflow-hidden rounded-3xl border border-slate-200">
                  <iframe
                    title="Delivery route map"
                    src={mapUrl}
                    className="h-72 w-full border-0"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
                  No tracking points available yet. Route details will appear once the driver starts moving.
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-900">Delivery address</p>
                  <p className="mt-2 text-sm text-slate-600 leading-6">{selectedOrder.delivery_address}</p>
                  {selectedOrder.city && <p className="text-sm text-slate-600">{selectedOrder.city}, {selectedOrder.state} {selectedOrder.postal_code}</p>}
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-900">Driver updates</p>
                  <p className="mt-2 text-sm text-slate-600 leading-6">{selectedOrder.assigned_driver_id ? 'Assigned' : 'Not yet assigned'}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">Route logs</h3>
                {logs.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-600">No delivery logs yet. Check back when the driver updates the route.</p>
                ) : (
                  <ol className="mt-3 space-y-3">
                    {logs.map((log) => (
                      <li key={log.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                        <p className="text-sm font-semibold text-slate-900">{log.status}</p>
                        <p className="mt-1 text-sm text-slate-600">{log.message ?? 'No details provided.'}</p>
                        <p className="mt-2 text-xs text-slate-500">{new Date(log.created_at ?? '').toLocaleString()}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
              Choose an order from the list to view route and delivery status.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
