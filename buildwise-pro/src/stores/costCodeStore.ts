import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { 
  type CostCode, 
  type CostCodeTemplate, 
  type ERPIntegration,
  type CostCodeMapping,
  type ConstructionMethod
} from '@/types'

interface CostCodeState {
  costCodes: CostCode[]
  templates: CostCodeTemplate[]
  integrations: ERPIntegration[]
  selectedTemplateId: string | null
  selectedIntegrationId: string | null
  isLoading: boolean
  
  // Actions
  setCostCodes: (codes: CostCode[]) => void
  addCostCode: (code: CostCode) => void
  updateCostCode: (id: string, updates: Partial<CostCode>) => void
  deleteCostCode: (id: string) => void
  
  // Template actions
  selectTemplate: (templateId: string) => void
  applyTemplate: (templateId: string) => void
  createCustomTemplate: (name: string, description: string, constructionType: ConstructionMethod) => void
  
  // Integration actions
  updateIntegration: (id: string, updates: Partial<ERPIntegration>) => void
  addMapping: (integrationId: string, mapping: CostCodeMapping) => void
  updateMapping: (integrationId: string, mappingId: string, updates: Partial<CostCodeMapping>) => void
  
  // Computed
  getCostCodeById: (id: string) => CostCode | undefined
  getCostCodeByCode: (code: string) => CostCode | undefined
  getRootCostCodes: () => CostCode[]
  getChildCodes: (parentId: string) => CostCode[]
  buildHierarchy: () => CostCode[]
}

// Mock data generators
const generateTraditionalTemplate = (): CostCode[] => [
  // Division 01 - General Requirements
  {
    id: 'cc-01',
    code: '01',
    name: 'General Requirements',
    category: 'other',
    level: 0,
    color: '#6366F1',
    isActive: true,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-01-1',
        code: '01.1',
        name: 'Project Management',
        category: 'labor',
        parentId: 'cc-01',
        level: 1,
        color: '#6366F1',
        unitType: 'hour',
        defaultMarkup: 35,
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-01-2',
        code: '01.2',
        name: 'Permits & Fees',
        category: 'other',
        parentId: 'cc-01',
        level: 1,
        color: '#6366F1',
        unitType: 'lump',
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  // Division 02 - Site Work
  {
    id: 'cc-02',
    code: '02',
    name: 'Site Work',
    category: 'subcontractor',
    level: 0,
    color: '#8B5CF6',
    isActive: true,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-02-1',
        code: '02.1',
        name: 'Excavation',
        category: 'equipment',
        parentId: 'cc-02',
        level: 1,
        color: '#8B5CF6',
        unitType: 'cubic yard',
        defaultMarkup: 25,
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-02-2',
        code: '02.2',
        name: 'Grading & Compaction',
        category: 'labor',
        parentId: 'cc-02',
        level: 1,
        color: '#8B5CF6',
        unitType: 'sqft',
        defaultMarkup: 20,
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  // Division 03 - Concrete
  {
    id: 'cc-03',
    code: '03',
    name: 'Concrete',
    category: 'materials',
    level: 0,
    color: '#10B981',
    isActive: true,
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-03-1',
        code: '03.1',
        name: 'Footings',
        category: 'materials',
        parentId: 'cc-03',
        level: 1,
        color: '#10B981',
        unitType: 'cubic yard',
        defaultMarkup: 30,
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-03-2',
        code: '03.2',
        name: 'Foundation Walls',
        category: 'materials',
        parentId: 'cc-03',
        level: 1,
        color: '#10B981',
        unitType: 'sqft',
        defaultMarkup: 30,
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-03-3',
        code: '03.3',
        name: 'Slabs',
        category: 'materials',
        parentId: 'cc-03',
        level: 1,
        color: '#10B981',
        unitType: 'sqft',
        defaultMarkup: 25,
        isActive: true,
        order: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  // Division 06 - Framing
  {
    id: 'cc-06',
    code: '06',
    name: 'Wood & Plastic',
    category: 'materials',
    level: 0,
    color: '#F59E0B',
    isActive: true,
    order: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-06-1',
        code: '06.1',
        name: 'Rough Carpentry',
        category: 'materials',
        parentId: 'cc-06',
        level: 1,
        color: '#F59E0B',
        unitType: 'lf',
        defaultMarkup: 35,
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        children: [
          {
            id: 'cc-06-1-1',
            code: '06.1.1',
            name: 'Wall Framing',
            category: 'materials',
            parentId: 'cc-06-1',
            level: 2,
            color: '#F59E0B',
            unitType: 'lf',
            defaultMarkup: 35,
            accountingCode: 'MAT-FRAME-WALL',
            isActive: true,
            order: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          {
            id: 'cc-06-1-2',
            code: '06.1.2',
            name: 'Floor Framing',
            category: 'materials',
            parentId: 'cc-06-1',
            level: 2,
            color: '#F59E0B',
            unitType: 'sqft',
            defaultMarkup: 35,
            accountingCode: 'MAT-FRAME-FLOOR',
            isActive: true,
            order: 2,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
      },
    ],
  },
]

const generate3DPrintingTemplate = (): CostCode[] => [
  {
    id: 'cc-3d-01',
    code: '3D-01',
    name: '3D Printing Preparation',
    category: 'labor',
    level: 0,
    color: '#EC4899',
    isActive: true,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-3d-01-1',
        code: '3D-01.1',
        name: 'Site Preparation for Printer',
        category: 'labor',
        parentId: 'cc-3d-01',
        level: 1,
        color: '#EC4899',
        unitType: 'hour',
        defaultMarkup: 40,
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-3d-01-2',
        code: '3D-01.2',
        name: 'Printer Calibration',
        category: 'labor',
        parentId: 'cc-3d-01',
        level: 1,
        color: '#EC4899',
        unitType: 'hour',
        defaultMarkup: 50,
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  {
    id: 'cc-3d-02',
    code: '3D-02',
    name: '3D Printing Materials',
    category: 'materials',
    level: 0,
    color: '#14B8A6',
    isActive: true,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-3d-02-1',
        code: '3D-02.1',
        name: 'Concrete Mix for 3D Printing',
        category: 'materials',
        parentId: 'cc-3d-02',
        level: 1,
        color: '#14B8A6',
        unitType: 'cubic yard',
        defaultMarkup: 30,
        accountingCode: '3D-MAT-CONCRETE',
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-3d-02-2',
        code: '3D-02.2',
        name: 'Reinforcement Mesh',
        category: 'materials',
        parentId: 'cc-3d-02',
        level: 1,
        color: '#14B8A6',
        unitType: 'sqft',
        defaultMarkup: 25,
        accountingCode: '3D-MAT-MESH',
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  {
    id: 'cc-3d-03',
    code: '3D-03',
    name: '3D Printing Operations',
    category: 'equipment',
    level: 0,
    color: '#F97316',
    isActive: true,
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-3d-03-1',
        code: '3D-03.1',
        name: 'Printer Rental/Operation',
        category: 'equipment',
        parentId: 'cc-3d-03',
        level: 1,
        color: '#F97316',
        unitType: 'hour',
        defaultMarkup: 20,
        accountingCode: '3D-EQUIP-PRINTER',
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
]

const generateSIPsTemplate = (): CostCode[] => [
  {
    id: 'cc-sip-01',
    code: 'SIP-01',
    name: 'SIPs Materials',
    category: 'materials',
    level: 0,
    color: '#0EA5E9',
    isActive: true,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-sip-01-1',
        code: 'SIP-01.1',
        name: 'Wall Panels',
        category: 'materials',
        parentId: 'cc-sip-01',
        level: 1,
        color: '#0EA5E9',
        unitType: 'sqft',
        defaultMarkup: 30,
        accountingCode: 'SIP-MAT-WALL',
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'cc-sip-01-2',
        code: 'SIP-01.2',
        name: 'Roof Panels',
        category: 'materials',
        parentId: 'cc-sip-01',
        level: 1,
        color: '#0EA5E9',
        unitType: 'sqft',
        defaultMarkup: 30,
        accountingCode: 'SIP-MAT-ROOF',
        isActive: true,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
  {
    id: 'cc-sip-02',
    code: 'SIP-02',
    name: 'SIPs Installation',
    category: 'labor',
    level: 0,
    color: '#8B5CF6',
    isActive: true,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
    children: [
      {
        id: 'cc-sip-02-1',
        code: 'SIP-02.1',
        name: 'Panel Installation',
        category: 'labor',
        parentId: 'cc-sip-02',
        level: 1,
        color: '#8B5CF6',
        unitType: 'sqft',
        defaultMarkup: 40,
        accountingCode: 'SIP-LAB-INSTALL',
        isActive: true,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
  },
]

// Mock Buildertrend integration
const mockBuildertrend: ERPIntegration = {
  id: 'erp-1',
  name: 'Buildertrend',
  type: 'buildertrend',
  status: 'connected',
  config: {
    apiKey: 'demo-key-12345',
    apiUrl: 'https://api.buildertrend.com/v2',
    companyId: 'DEMO-COMPANY',
    lastSync: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    syncFrequency: 'realtime',
  },
  capabilities: [
    'cost-codes',
    'estimates',
    'budgets',
    'job-costing',
    'bom',
    'schedules',
    'change-orders',
  ],
  mappings: [
    {
      id: 'map-1',
      localCodeId: 'cc-06-1-1',
      externalCode: 'BT-FRAME-WALL',
      externalName: 'Wall Framing Labor',
      fieldMappings: [
        {
          field: 'code',
          localPath: 'code',
          externalPath: 'costCode',
          transform: 'uppercase',
        },
        {
          field: 'name',
          localPath: 'name',
          externalPath: 'description',
        },
        {
          field: 'cost',
          localPath: 'defaultMarkup',
          externalPath: 'markupPercentage',
          transform: 'number',
        },
      ],
      isValid: true,
    },
  ],
}

// Templates
const traditionalTemplate: CostCodeTemplate = {
  id: 'template-1',
  name: 'Traditional Construction (CSI MasterFormat)',
  description: 'Standard cost codes following CSI MasterFormat divisions for traditional stick-built construction',
  constructionType: 'traditional',
  codes: generateTraditionalTemplate(),
  industry: 'residential',
  version: '2023.1',
  isDefault: true,
}

const printingTemplate: CostCodeTemplate = {
  id: 'template-2',
  name: '3D Printing Construction',
  description: 'Specialized cost codes for 3D printed concrete construction projects',
  constructionType: '3d-printing',
  codes: generate3DPrintingTemplate(),
  industry: 'residential',
  version: '2023.1',
  isDefault: false,
}

const sipsTemplate: CostCodeTemplate = {
  id: 'template-3',
  name: 'SIPs Construction',
  description: 'Cost codes optimized for Structural Insulated Panel construction',
  constructionType: 'sips',
  codes: generateSIPsTemplate(),
  industry: 'residential',
  version: '2023.1',
  isDefault: false,
}

export const useCostCodeStore = create<CostCodeState>()(
  devtools(
    persist(
      (set, get) => ({
        costCodes: generateTraditionalTemplate(),
        templates: [traditionalTemplate, printingTemplate, sipsTemplate],
        integrations: [mockBuildertrend],
        selectedTemplateId: 'template-1',
        selectedIntegrationId: 'erp-1',
        isLoading: false,
        
        setCostCodes: (codes) => set({ costCodes: codes }),
        
        addCostCode: (code) => set((state) => ({
          costCodes: [...state.costCodes, code],
        })),
        
        updateCostCode: (id, updates) => set((state) => ({
          costCodes: state.costCodes.map((code) =>
            code.id === id ? { ...code, ...updates, updatedAt: new Date() } : code
          ),
        })),
        
        deleteCostCode: (id) => set((state) => {
          const filterCodes = (codes: CostCode[]): CostCode[] => {
            return codes.filter(code => {
              if (code.id === id) return false
              if (code.children) {
                code.children = filterCodes(code.children)
              }
              return true
            })
          }
          return { costCodes: filterCodes(state.costCodes) }
        }),
        
        selectTemplate: (templateId) => set({ selectedTemplateId: templateId }),
        
        applyTemplate: (templateId) => {
          const template = get().templates.find(t => t.id === templateId)
          if (template) {
            set({ 
              costCodes: JSON.parse(JSON.stringify(template.codes)), // Deep clone
              selectedTemplateId: templateId 
            })
          }
        },
        
        createCustomTemplate: (name, description, constructionType) => {
          const newTemplate: CostCodeTemplate = {
            id: `template-${Date.now()}`,
            name,
            description,
            constructionType,
            codes: get().costCodes,
            industry: 'residential',
            version: '1.0',
            isDefault: false,
          }
          set((state) => ({
            templates: [...state.templates, newTemplate],
          }))
        },
        
        updateIntegration: (id, updates) => set((state) => ({
          integrations: state.integrations.map((integration) =>
            integration.id === id ? { ...integration, ...updates } : integration
          ),
        })),
        
        addMapping: (integrationId, mapping) => set((state) => ({
          integrations: state.integrations.map((integration) =>
            integration.id === integrationId
              ? { ...integration, mappings: [...integration.mappings, mapping] }
              : integration
          ),
        })),
        
        updateMapping: (integrationId, mappingId, updates) => set((state) => ({
          integrations: state.integrations.map((integration) =>
            integration.id === integrationId
              ? {
                  ...integration,
                  mappings: integration.mappings.map((mapping) =>
                    mapping.id === mappingId ? { ...mapping, ...updates } : mapping
                  ),
                }
              : integration
          ),
        })),
        
        getCostCodeById: (id) => {
          const findCode = (codes: CostCode[]): CostCode | undefined => {
            for (const code of codes) {
              if (code.id === id) return code
              if (code.children) {
                const found = findCode(code.children)
                if (found) return found
              }
            }
            return undefined
          }
          return findCode(get().costCodes)
        },
        
        getCostCodeByCode: (code) => {
          const findCode = (codes: CostCode[]): CostCode | undefined => {
            for (const c of codes) {
              if (c.code === code) return c
              if (c.children) {
                const found = findCode(c.children)
                if (found) return found
              }
            }
            return undefined
          }
          return findCode(get().costCodes)
        },
        
        getRootCostCodes: () => {
          return get().costCodes.filter(code => !code.parentId)
        },
        
        getChildCodes: (parentId) => {
          const findChildren = (codes: CostCode[]): CostCode[] => {
            for (const code of codes) {
              if (code.id === parentId && code.children) {
                return code.children
              }
              if (code.children) {
                const found = findChildren(code.children)
                if (found.length > 0) return found
              }
            }
            return []
          }
          return findChildren(get().costCodes)
        },
        
        buildHierarchy: () => {
          return get().costCodes
        },
      }),
      {
        name: 'cost-code-storage',
        partialize: (state) => ({
          costCodes: state.costCodes,
          templates: state.templates,
          integrations: state.integrations,
          selectedTemplateId: state.selectedTemplateId,
          selectedIntegrationId: state.selectedIntegrationId,
        }),
      }
    )
  )
)