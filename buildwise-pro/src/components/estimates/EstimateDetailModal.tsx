import { FileText, Download, Send, Copy, Edit, Trash2, Eye, CheckCircle } from 'lucide-react'
import { Modal, ModalFooter } from '@/components/common/Modal'
import { Button } from '@/components/common/Button'
import { type Estimate } from '@/types'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { cn } from '@/lib/utils'

interface EstimateDetailModalProps {
  estimate: Estimate | null
  isOpen: boolean
  onClose: () => void
  onEdit?: () => void
  onDuplicate?: () => void
  onDelete?: () => void
  onSend?: () => void
  onExport?: () => void
}

export function EstimateDetailModal({ 
  estimate, 
  isOpen, 
  onClose,
  onEdit,
  onDuplicate,
  onDelete,
  onSend,
  onExport
}: EstimateDetailModalProps) {
  if (!estimate) return null

  const statusConfig = {
    draft: { label: 'Draft', color: 'text-slate-600 bg-slate-100' },
    sent: { label: 'Sent', color: 'text-blue-600 bg-blue-50' },
    viewed: { label: 'Viewed', color: 'text-purple-600 bg-purple-50' },
    accepted: { label: 'Accepted', color: 'text-green-600 bg-green-50' },
    declined: { label: 'Declined', color: 'text-red-600 bg-red-50' },
    expired: { label: 'Expired', color: 'text-amber-600 bg-amber-50' },
  }

  const status = statusConfig[estimate.status]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Estimate ${estimate.number}`}
      size="lg"
    >
      <div className="space-y-6">
        {/* Header Info */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {estimate.project.name}
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              {estimate.project.client.name}
            </p>
          </div>
          
          <span className={cn(
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
            status.color
          )}>
            {status.label}
          </span>
        </div>
        
        {/* Key Details Grid */}
        <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <p className="text-sm text-slate-500 mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-slate-900">
              {formatCurrency(estimate.total)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Valid Until</p>
            <p className="font-medium text-slate-900">
              {estimate.expiresAt ? formatDate(estimate.expiresAt) : 'No expiry'}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Created</p>
            <p className="font-medium text-slate-900">
              {formatDate(estimate.createdAt)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-500 mb-1">Project Type</p>
            <p className="font-medium text-slate-900 capitalize">
              {estimate.project.type}
            </p>
          </div>
        </div>
        
        {/* Timeline */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-3">Timeline</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <FileText size={16} className="text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Created</p>
                <p className="text-xs text-slate-500">{formatDate(estimate.createdAt)}</p>
              </div>
            </div>
            
            {estimate.sentAt && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Send size={16} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Sent to client</p>
                  <p className="text-xs text-slate-500">{formatDate(estimate.sentAt)}</p>
                </div>
              </div>
            )}
            
            {estimate.viewedAt && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Eye size={16} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Viewed by client</p>
                  <p className="text-xs text-slate-500">{formatDate(estimate.viewedAt)}</p>
                </div>
              </div>
            )}
            
            {estimate.status === 'accepted' && estimate.updatedAt && (
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle size={16} className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Accepted</p>
                  <p className="text-xs text-slate-500">{formatDate(estimate.updatedAt)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Line Items Summary */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-3">Summary</h4>
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <div className="p-3 bg-slate-50 border-b border-slate-200">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{estimate.lineItems.length} line items</span>
                <span className="font-medium text-slate-900">
                  Subtotal: {formatCurrency(estimate.subtotal)}
                </span>
              </div>
            </div>
            
            <div className="p-3 space-y-2">
              {estimate.tax > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax</span>
                  <span className="text-slate-900">{formatCurrency(estimate.tax)}</span>
                </div>
              )}
              
              {estimate.discount && estimate.discount.amount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    Discount
                    {estimate.discount.type === 'percentage' && 
                      ` (${estimate.discount.percentage}%)`
                    }
                  </span>
                  <span className="text-green-600">
                    -{formatCurrency(estimate.discount.amount)}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between text-sm font-semibold pt-2 border-t">
                <span className="text-slate-900">Total</span>
                <span className="text-slate-900">{formatCurrency(estimate.total)}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Notes */}
        {estimate.notes && (
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-2">Notes</h4>
            <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
              {estimate.notes}
            </p>
          </div>
        )}
      </div>
      
      <ModalFooter>
        <div className="flex items-center gap-2 flex-wrap">
          {estimate.status === 'draft' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                icon={Trash2}
                onClick={onDelete}
                className="text-red-600 hover:text-red-700"
              >
                Delete
              </Button>
              <Button
                variant="secondary"
                size="sm"
                icon={Edit}
                onClick={onEdit}
              >
                Edit
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={Send}
                onClick={onSend}
              >
                Send to Client
              </Button>
            </>
          )}
          
          <Button
            variant="secondary"
            size="sm"
            icon={Copy}
            onClick={onDuplicate}
          >
            Duplicate
          </Button>
          
          <Button
            variant="secondary"
            size="sm"
            icon={Download}
            onClick={onExport}
          >
            Export PDF
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </ModalFooter>
    </Modal>
  )
}