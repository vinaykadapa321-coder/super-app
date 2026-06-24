import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set) => ({
      user: {},
      categories: [],

      setUser: user => set({ user }),
      setCategories: categories => set({ categories }),
    }),
    {
      name: 'super-app-storage',
    }
  )
)

export default useStore