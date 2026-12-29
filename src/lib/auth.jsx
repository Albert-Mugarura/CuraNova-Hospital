import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from './supabase'

const AuthContext = createContext(null)

const STAFF_ROLES = ['super_admin', 'admin', 'hr', 'receptionist', 'content_manager']

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(supabaseConfigured)

  useEffect(() => {
    if (!supabaseConfigured || !supabase) {
      setLoading(false)
      return
    }

    let mounted = true

    async function loadProfile(userId) {
      const { data } = await supabase
        .from('profiles')
        .select('id, email, role, full_name, is_active')
        .eq('id', userId)
        .maybeSingle()
      return data ?? null
    }

    async function load() {
      const { data } = await supabase.auth.getSession()
      if (!mounted) return
      const nextSession = data.session ?? null
      setSession(nextSession)
      if (nextSession?.user) {
        const p = await loadProfile(nextSession.user.id)
        if (mounted) setProfile(p)
      } else {
        setProfile(null)
      }
      if (mounted) setLoading(false)
    }

    load()

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession)
      if (newSession?.user) {
        const p = await loadProfile(newSession.user.id)
        setProfile(p)
      } else {
        setProfile(null)
      }
      setLoading(false)
    })

    return () => {
      mounted = false
      sub.subscription.unsubscribe()
    }
  }, [])

  async function signIn(email, password) {
    if (!supabase) throw new Error('Supabase is not configured yet.')
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  }

  async function signOut() {
    if (!supabase) return
    await supabase.auth.signOut()
    setProfile(null)
    setSession(null)
  }

  const role = profile?.role ?? null
  const isActive = profile?.is_active !== false
  const isSuperAdmin = role === 'super_admin' && isActive
  const isAdmin = (role === 'admin' || role === 'super_admin') && isActive
  const isStaff = !!role && STAFF_ROLES.includes(role) && isActive

  function hasRole(...roles) {
    return !!role && isActive && roles.includes(role)
  }

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    role,
    isAdmin,
    isSuperAdmin,
    isStaff,
    hasRole,
    loading,
    signIn,
    signOut,
    configured: supabaseConfigured,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
