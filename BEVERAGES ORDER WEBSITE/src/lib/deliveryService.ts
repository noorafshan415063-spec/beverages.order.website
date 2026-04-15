import { supabase, hasSupabaseConfig } from './supabaseClient'
import type { Order, OrderItemPayload, Profile, Driver, DeliveryLog, TrackingPoint } from './deliveryTypes'

if (!hasSupabaseConfig || !supabase) {
  console.warn('Supabase is not configured. Delivery service functions will be no-ops.')
}

export async function fetchProfile(userId: string): Promise<Profile | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from<Profile>('profiles')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    console.error('fetchProfile error', error)
    return null
  }

  return data
}

export async function upsertProfile(profile: Partial<Profile> & { user_id: string }): Promise<Profile | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from<Profile>('profiles')
    .upsert(profile, { onConflict: 'user_id' })
    .select()
    .single()

  if (error) {
    console.error('upsertProfile error', error)
    return null
  }

  return data
}

export async function createOrder(
  userId: string,
  deliveryInfo: {
    delivery_address: string
    phone: string
    city?: string
    state?: string
    postal_code?: string
    country?: string
  },
  items: OrderItemPayload[],
): Promise<Order | null> {
  if (!supabase) return null
  const total = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0)

  const { data, error } = await supabase
    .from<Order>('orders')
    .insert([
      {
        user_id: userId,
        status: 'pending',
        delivery_address: deliveryInfo.delivery_address,
        phone: deliveryInfo.phone,
        city: deliveryInfo.city,
        state: deliveryInfo.state,
        postal_code: deliveryInfo.postal_code,
        country: deliveryInfo.country,
        total,
        order_items: items.map((item) => ({
          product_id: item.product_id,
          product_name: item.product_name,
          unit_price: item.unit_price,
          quantity: item.quantity,
        })),
      },
    ])
    .select('*, order_items(*)')
    .single()

  if (error) {
    console.error('createOrder error', error)
    return null
  }

  return data
}

export async function fetchOrders(userId: string): Promise<Order[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from<Order>('orders')
    .select('*, order_items(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('fetchOrders error', error)
    return []
  }

  return data ?? []
}

export async function fetchOrder(orderId: string): Promise<Order | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from<Order>('orders')
    .select('*, order_items(*)')
    .eq('id', orderId)
    .single()

  if (error) {
    console.error('fetchOrder error', error)
    return null
  }

  return data
}

export async function fetchAllOrders(): Promise<Order[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from<Order>('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('fetchAllOrders error', error)
    return []
  }

  return data ?? []
}

export async function fetchDrivers(): Promise<Driver[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from<Driver>('drivers').select('*').order('created_at', { ascending: true })
  if (error) {
    console.error('fetchDrivers error', error)
    return []
  }
  return data ?? []
}

export async function assignDriver(orderId: string, driverId: string): Promise<Order | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from<Order>('orders')
    .update({ assigned_driver_id: driverId, status: 'assigned' })
    .eq('id', orderId)
    .select('*')
    .single()

  if (error) {
    console.error('assignDriver error', error)
    return null
  }

  return data
}

export async function createDeliveryLog(payload: {
  order_id: string
  driver_id?: string
  status: string
  message?: string
  location_lat?: number
  location_lng?: number
}): Promise<DeliveryLog | null> {
  if (!supabase) return null
  const { data, error } = await supabase.from<DeliveryLog>('delivery_logs').insert([payload]).select().single()

  if (error) {
    console.error('createDeliveryLog error', error)
    return null
  }

  return data
}

export async function fetchDeliveryLogs(orderId: string): Promise<DeliveryLog[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from<DeliveryLog>('delivery_logs')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true })

  if (error) {
    console.error('fetchDeliveryLogs error', error)
    return []
  }

  return data ?? []
}

export async function createTrackingPoint(orderId: string, driverId: string | undefined, lat: number, lng: number): Promise<TrackingPoint | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from<TrackingPoint>('tracking_points')
    .insert([{ order_id: orderId, driver_id: driverId ?? null, lat, lng }])
    .select()
    .single()

  if (error) {
    console.error('createTrackingPoint error', error)
    return null
  }

  return data
}

export async function fetchTrackingPoints(orderId: string): Promise<TrackingPoint[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from<TrackingPoint>('tracking_points')
    .select('*')
    .eq('order_id', orderId)
    .order('recorded_at', { ascending: true })

  if (error) {
    console.error('fetchTrackingPoints error', error)
    return []
  }

  return data ?? []
}
