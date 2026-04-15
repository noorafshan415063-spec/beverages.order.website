export type OrderStatus = 'pending' | 'assigned' | 'in_transit' | 'delivered'

export interface DeliveryAddress {
  delivery_address: string
  city?: string
  state?: string
  postal_code?: string
  country?: string
  phone: string
}

export interface Profile {
  id: string
  user_id: string
  full_name?: string
  phone?: string
  delivery_address?: string
  city?: string
  state?: string
  postal_code?: string
  country?: string
  updated_at?: string
  created_at?: string
}

export interface OrderItemPayload {
  product_id: string
  product_name: string
  unit_price: number
  quantity: number
}

export interface OrderItem extends OrderItemPayload {
  id: string
  order_id: string
  created_at?: string
}

export interface Order {
  id: string
  user_id: string
  status: OrderStatus
  delivery_address: string
  city?: string
  state?: string
  postal_code?: string
  country?: string
  phone?: string
  total: number
  assigned_driver_id?: string | null
  eta?: string | null
  created_at?: string
  updated_at?: string
  order_items?: OrderItem[]
}

export interface Driver {
  id: string
  name: string
  email?: string
  phone?: string
  vehicle?: string
  current_lat?: number | null
  current_lng?: number | null
  status?: string
  updated_at?: string
  created_at?: string
}

export interface DeliveryLog {
  id: string
  order_id: string
  driver_id?: string | null
  status: string
  message?: string
  location_lat?: number | null
  location_lng?: number | null
  created_at?: string
}

export interface TrackingPoint {
  id: string
  order_id: string
  driver_id?: string | null
  lat: number
  lng: number
  recorded_at?: string
}
