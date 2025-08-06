import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type Client } from '@/types'
import { generateClients } from '@/data/generators'

interface ClientStore {
  clients: Client[]
  isLoading: boolean
  
  // Actions
  addClient: (client: Client) => void
  updateClient: (id: string, updates: Partial<Client>) => void
  deleteClient: (id: string) => void
  getClientById: (id: string) => Client | undefined
  getTopClients: (limit?: number) => Client[]
  searchClients: (query: string) => Client[]
}

export const useClientStore = create<ClientStore>()(
  persist(
    (set, get) => ({
      clients: generateClients(50),
      isLoading: false,
      
      addClient: (client) => {
        set((state) => ({
          clients: [...state.clients, client]
        }))
      },
      
      updateClient: (id, updates) => {
        set((state) => ({
          clients: state.clients.map((client) =>
            client.id === id ? { ...client, ...updates } : client
          )
        }))
      },
      
      deleteClient: (id) => {
        set((state) => ({
          clients: state.clients.filter((client) => client.id !== id)
        }))
      },
      
      getClientById: (id) => {
        return get().clients.find((client) => client.id === id)
      },
      
      getTopClients: (limit = 5) => {
        return [...get().clients]
          .sort((a, b) => b.totalRevenue - a.totalRevenue)
          .slice(0, limit)
      },
      
      searchClients: (query) => {
        const searchLower = query.toLowerCase()
        return get().clients.filter(client =>
          client.name.toLowerCase().includes(searchLower) ||
          client.email.toLowerCase().includes(searchLower) ||
          client.company?.toLowerCase().includes(searchLower) ||
          client.phone.includes(query)
        )
      },
    }),
    {
      name: 'buildwise-clients',
    }
  )
)