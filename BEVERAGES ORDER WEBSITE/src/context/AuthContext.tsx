import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { supabase, hasSupabaseConfig } from '../lib/supabaseClient'
import type { Session, User } from '@supabase/supabase-js'

interface AuthContextValue {
  user: User | null
  session: Session | null
  loading: boolean
  isAdmin: boolean
  configError: string | null
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [configError] = useState<string | null>(
    hasSupabaseConfig ? null : 'Missing Supabase environment variables: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY',
  )

  useEffect(() => {
    if (!hasSupabaseConfig || !supabase) {
      setLoading(false)
      return
    }

    const supabaseClient = supabase

    supabaseClient.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setUser(data.session?.user ?? null)
      setLoading(false)
    })

    const { data: listener } = supabaseClient.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
      setUser(newSession?.user ?? null)
      setLoading(false)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const isAdmin = useMemo(() => {
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL
    return Boolean(user?.email && adminEmail && user.email === adminEmail)
  }, [user])

  const signUp = async (email: string, password: string) => {
    if (!hasSupabaseConfig || !supabase) {
      return { error: new Error('Supabase is not configured correctly.') }
    }
    const supabaseClient = supabase
    const { error } = await supabaseClient.auth.signUp({ email, password })
    return { error }
  }

  const signIn = async (email: string, password: string) => {
    if (!hasSupabaseConfig || !supabase) {
      return { error: new Error('Supabase is not configured correctly.') }
    }
    const supabaseClient = supabase
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signOut = async () => {
    if (!hasSupabaseConfig || !supabase) {
      return
    }
    const supabaseClient = supabase
    await supabaseClient.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ user, session, loading, configError, signUp, signIn, signOut, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
