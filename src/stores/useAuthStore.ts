// stores/useAuthStore.ts
import { User } from '@/types/user'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  token: string | null
  user: User | null
  login: (payload: { token: string, user: AuthState['user'] }) => void
  logout: () => void
  isLoggedIn: () => boolean
  reset: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,

      login: ({ token, user }) => {
        set({ token, user })
      },

      logout: () => {
        set({ token: null, user: null })
      },

      isLoggedIn: () => {
        return !!get().token
      },

      reset: () => {
        set({ token: null, user: null })
      },
    }),
    {
      name: 'fazdecoreAuth',
    }
  )
)