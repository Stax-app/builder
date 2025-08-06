NO  import { useState, useEffect } from 'react'
import { Search, Plus, User, Building2, Mail, Phone } from 'lucide-react'
import { Input } from '@/components/common/Input'
import { FloatingInput } from '@/components/common/FloatingInput'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { ClientCard } from '../ClientCard'
import { motion, AnimatePresence } from 'framer-motion'
import { type Client } from '@/types'
import { useClientStore } from '@/stores/clientStore'
import { cn } from '@/lib/utils'

interface ClientDetailsStepProps {
  data: {
    clientId?: string
    newClient?: Partial<Client>
  }
  onChange: (data: any) => void
}

export function ClientDetailsStep({ data, onChange }: ClientDetailsStepProps) {
  const [isCreatingNew, setIsCreatingNew] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { clients } = useClientStore()
  
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.company?.toLowerCase().includes(searchQuery.toLowerCase())
  )
  
  const selectedClient = data.clientId 
    ? clients.find(c => c.id === data.clientId)
    : null
    
  useEffect(() => {
    if (data.newClient) {
      setIsCreatingNew(true)
    }
  }, [data.newClient])
  
  const handleSelectClient = (client: Client) => {
    onChange({
      clientId: client.id,
      newClient: undefined,
    })
    setIsCreatingNew(false)
  }
  
  const handleNewClientChange = (field: keyof Client, value: string) => {
    onChange({
      clientId: undefined,
      newClient: {
        ...data.newClient,
        [field]: value,
      },
    })
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h3 font-semibold text-slate-900 mb-2">Client Information</h2>
        <p className="text-slate-600">Select an existing client or create a new one for this project</p>
      </div>
      
      {!isCreatingNew && !selectedClient && (
        <>
          {/* Search Bar */}
          <div className="flex gap-3">
            <Input
              icon={Search}
              placeholder="Search clients by name, email, or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button
              variant="secondary"
              icon={Plus}
              onClick={() => setIsCreatingNew(true)}
            >
              New Client
            </Button>
          </div>
          
          {/* Client List */}
          <div className="relative max-h-[600px] rounded-lg border border-neutral-200 p-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[580px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-neutral-100">
              <AnimatePresence>
                {filteredClients.map((client, index) => (
                  <motion.div
                    key={client.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ClientCard
                      client={client}
                      isSelected={data.clientId === client.id}
                      onClick={() => handleSelectClient(client)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          
          {filteredClients.length === 0 && (
            <Card className="py-12 text-center">
              <p className="text-slate-500">No clients found matching your search</p>
              <Button
                variant="primary"
                icon={Plus}
                onClick={() => setIsCreatingNew(true)}
                className="mt-4"
              >
                Create New Client
              </Button>
            </Card>
          )}
        </>
      )}
      
      {/* Selected Client Display */}
      {selectedClient && !isCreatingNew && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="border-2 border-accent-green">
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent-green/10 rounded-lg">
                    <User size={24} className="text-accent-green" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-primary-charcoal">
                      {selectedClient.name}
                    </h3>
                    {selectedClient.company && (
                      <p className="text-neutral-600 flex items-center gap-1 mt-1">
                        <Building2 size={16} />
                        {selectedClient.company}
                      </p>
                    )}
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-sm text-neutral-500">Email</p>
                        <p className="text-sm font-medium text-primary-charcoal">{selectedClient.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-500">Phone</p>
                        <p className="text-sm font-medium text-primary-charcoal">{selectedClient.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-500">Type</p>
                        <p className="text-sm font-medium text-primary-charcoal capitalize">{selectedClient.type}</p>
                      </div>
                      <div>
                        <p className="text-sm text-neutral-500">Previous Projects</p>
                        <p className="text-sm font-medium text-primary-charcoal">{selectedClient.previousProjects}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onChange({ clientId: undefined, newClient: undefined })
                  }}
                >
                  Change
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
      
      {/* New Client Form */}
      {isCreatingNew && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-primary-charcoal">New Client Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsCreatingNew(false)
                onChange({ clientId: undefined, newClient: undefined })
              }}
            >
              Cancel
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FloatingInput
              label="Full Name"
              icon={User}
              value={data.newClient?.name || ''}
              onChange={(e) => handleNewClientChange('name', e.target.value)}
              required
              variant="outlined"
            />
            
            <FloatingInput
              label="Email Address"
              type="email"
              icon={Mail}
              value={data.newClient?.email || ''}
              onChange={(e) => handleNewClientChange('email', e.target.value)}
              required
              variant="outlined"
            />
            
            <FloatingInput
              label="Phone Number"
              type="tel"
              icon={Phone}
              value={data.newClient?.phone || ''}
              onChange={(e) => handleNewClientChange('phone', e.target.value)}
              required
              variant="outlined"
            />
            
            <FloatingInput
              label="Company Name"
              icon={Building2}
              value={data.newClient?.company || ''}
              onChange={(e) => handleNewClientChange('company', e.target.value)}
              variant="outlined"
              hint="Optional - Leave blank for individual clients"
            />
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-neutral-700 mb-3">
                Client Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {([
                  { value: 'residential', label: 'Residential', icon: '🏠' },
                  { value: 'commercial', label: 'Commercial', icon: '🏢' },
                  { value: 'industrial', label: 'Industrial', icon: '🏭' }
                ] as const).map((type) => (
                  <motion.button
                    key={type.value}
                    type="button"
                    onClick={() => handleNewClientChange('type', type.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      'relative p-4 rounded-xl border-2 text-center transition-all overflow-hidden group',
                      data.newClient?.type === type.value
                        ? 'ring-2 ring-offset-1 ring-accent-green border-accent-green bg-green-50'
                        : 'border-neutral-200 hover:border-neutral-300 bg-white hover:bg-neutral-50'
                    )}
                  >
                    <div className="relative z-10">
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <p className={cn(
                        'font-medium',
                        data.newClient?.type === type.value
                          ? 'text-accent-green'
                          : 'text-neutral-700'
                      )}>
                        {type.label}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}