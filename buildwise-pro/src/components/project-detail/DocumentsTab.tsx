import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileText, 
  Image, 
  FileSpreadsheet, 
  Archive,
  Download,
  Trash2,
  Upload,
  File,
  X
} from 'lucide-react'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { EmptyState } from '@/components/common/EmptyState'
import { formatDate } from '@/utils/formatters'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'

interface Document {
  id: string
  name: string
  type: 'pdf' | 'spreadsheet' | 'document' | 'image' | 'archive'
  size: number
  uploadedAt: Date
  uploadedBy: string
}

interface DocumentsTabProps {
  documents: Document[]
}

export function DocumentsTab({ documents }: DocumentsTabProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    return (bytes / (1024 * 1024 * 1024)).toFixed(1) + ' GB'
  }

  const getFileIcon = (type: Document['type']) => {
    const icons = {
      pdf: { icon: FileText, color: 'text-red-600 bg-red-50' },
      spreadsheet: { icon: FileSpreadsheet, color: 'text-green-600 bg-green-50' },
      document: { icon: FileText, color: 'text-blue-600 bg-blue-50' },
      image: { icon: Image, color: 'text-purple-600 bg-purple-50' },
      archive: { icon: Archive, color: 'text-amber-600 bg-amber-50' }
    }
    
    return icons[type] || { icon: File, color: 'text-neutral-600 bg-neutral-50' }
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)
    
    // Handle file upload logic here
    const files = Array.from(e.dataTransfer.files)
    console.log('Dropped files:', files)
  }

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Upload Zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-all",
          isDragActive 
            ? "border-primary-navy bg-primary-navy/5" 
            : "border-neutral-300 hover:border-neutral-400"
        )}
      >
        <Upload className={cn(
          "w-12 h-12 mx-auto mb-4 transition-colors",
          isDragActive ? "text-primary-navy" : "text-neutral-400"
        )} />
        
        <h3 className="text-lg font-medium text-primary-charcoal mb-2">
          {isDragActive ? "Drop files here" : "Upload Documents"}
        </h3>
        
        <p className="text-sm text-neutral-500 mb-4">
          Drag and drop files here, or click to browse
        </p>
        
        <Button variant="secondary" icon={Upload}>
          Choose Files
        </Button>
        
        <p className="text-xs text-neutral-400 mt-4">
          Supported formats: PDF, DOC, XLS, JPG, PNG, ZIP (Max 50MB)
        </p>
      </div>

      {/* Action Bar */}
      {selectedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between p-4 bg-blue-50 rounded-lg"
        >
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-blue-900">
              {selectedFiles.length} file{selectedFiles.length !== 1 ? 's' : ''} selected
            </p>
            <button
              onClick={() => setSelectedFiles([])}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Clear selection
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" icon={Download}>
              Download
            </Button>
            <Button variant="secondary" size="sm" icon={Trash2} className="text-red-600">
              Delete
            </Button>
          </div>
        </motion.div>
      )}

      {/* Documents Grid */}
      {documents.length === 0 ? (
        <Card className="py-12">
          <EmptyState
            icon={FileText}
            title="No documents yet"
            description="Upload your first document to get started"
            action={{
              label: 'Upload Document',
              onClick: () => console.log('Upload clicked'),
              icon: Upload,
            }}
          />
        </Card>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {documents.map((document) => {
            const { icon: Icon, color } = getFileIcon(document.type)
            const isSelected = selectedFiles.includes(document.id)
            
            return (
              <motion.div key={document.id} variants={staggerItem}>
                <Card 
                  hoverable 
                  clickable
                  onClick={() => toggleFileSelection(document.id)}
                  className={cn(
                    "relative group transition-all",
                    isSelected && "ring-2 ring-primary-navy"
                  )}
                >
                  <div className="p-4">
                    {/* Selection Indicator */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-primary-navy rounded-full flex items-center justify-center z-10"
                        >
                          <X className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* File Icon */}
                    <div className={cn(
                      "w-12 h-12 rounded-lg flex items-center justify-center mb-3",
                      color
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    {/* File Info */}
                    <h4 className="font-medium text-primary-charcoal truncate mb-1">
                      {document.name}
                    </h4>
                    
                    <p className="text-xs text-neutral-500 mb-3">
                      {formatFileSize(document.size)}
                    </p>
                    
                    <div className="text-xs text-neutral-400 space-y-0.5">
                      <p>{formatDate(document.uploadedAt)}</p>
                      <p>by {document.uploadedBy}</p>
                    </div>
                    
                    {/* Hover Actions */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Download}
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation()
                          console.log('Download:', document.name)
                        }}
                      >
                        Download
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        onClick={(e) => {
                          e.stopPropagation()
                          console.log('Delete:', document.name)
                        }}
                        className="text-red-600 hover:text-red-700"
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      {/* Storage Info */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-primary-charcoal">Storage Used</p>
            <p className="text-xs text-neutral-500 mt-0.5">
              {documents.length} files • {formatFileSize(documents.reduce((sum, doc) => sum + doc.size, 0))}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-32 h-2 bg-neutral-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary-navy to-blue-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '23%' }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
            <span className="text-xs text-neutral-500">23% of 100GB</span>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}