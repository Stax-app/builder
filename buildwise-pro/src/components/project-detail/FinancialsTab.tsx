import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  Receipt, 
  CreditCard,
  FileText,
  Plus,
  Minus
} from 'lucide-react'
import { Card, CardHeader, CardTitle } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/lib/utils'
import CountUp from 'react-countup'

interface Transaction {
  id: string
  date: Date
  itemNumber: string
  description: string
  type: 'invoice' | 'payment' | 'change-order'
  amount: number
}

interface FinancialsTabProps {
  budget: {
    estimated: number
    actual?: number
  }
  transactions: Transaction[]
}

export function FinancialsTab({ budget, transactions }: FinancialsTabProps) {
  // Calculate financial summary
  const totalInvoiced = transactions
    .filter(t => t.type === 'invoice' || t.type === 'change-order')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  
  const totalPaid = transactions
    .filter(t => t.type === 'payment')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)
  
  const changeOrders = transactions
    .filter(t => t.type === 'change-order')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const outstandingBalance = totalInvoiced - totalPaid

  const getTypeBadge = (type: Transaction['type']) => {
    const styles = {
      'invoice': 'bg-blue-50 text-blue-700',
      'payment': 'bg-green-50 text-green-700',
      'change-order': 'bg-amber-50 text-amber-700'
    }
    
    const labels = {
      'invoice': 'Invoice',
      'payment': 'Payment',
      'change-order': 'Change Order'
    }
    
    return (
      <span className={cn(
        "px-2 py-1 text-xs font-medium rounded-full",
        styles[type]
      )}>
        {labels[type]}
      </span>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Financial Summary */}
      <motion.div 
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <motion.div variants={staggerItem}>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-neutral-400">Total Contract</p>
                <p className="text-xl font-semibold text-primary-charcoal">
                  <CountUp
                    end={budget.estimated}
                    duration={1.5}
                    prefix="$"
                    separator=","
                  />
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-50">
                <Receipt className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-neutral-400">Total Billed</p>
                <p className="text-xl font-semibold text-primary-charcoal">
                  <CountUp
                    end={totalInvoiced}
                    duration={1.5}
                    prefix="$"
                    separator=","
                  />
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-neutral-400">Total Paid</p>
                <p className="text-xl font-semibold text-primary-charcoal">
                  <CountUp
                    end={totalPaid}
                    duration={1.5}
                    prefix="$"
                    separator=","
                  />
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={staggerItem}>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-50">
                <DollarSign className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-neutral-400">Outstanding</p>
                <p className="text-xl font-semibold text-primary-charcoal">
                  <CountUp
                    end={outstandingBalance}
                    duration={1.5}
                    prefix="$"
                    separator=","
                  />
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-400 mb-1">Change Orders</p>
              <p className="text-2xl font-semibold text-primary-charcoal">
                {formatCurrency(changeOrders)}
              </p>
            </div>
            <div className={cn(
              "p-3 rounded-lg",
              changeOrders > 0 ? "bg-green-50" : "bg-neutral-50"
            )}>
              {changeOrders > 0 ? (
                <Plus className="w-5 h-5 text-green-600" />
              ) : (
                <Minus className="w-5 h-5 text-neutral-400" />
              )}
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-400 mb-1">Collection Rate</p>
              <p className="text-2xl font-semibold text-primary-charcoal">
                {totalInvoiced > 0 ? Math.round((totalPaid / totalInvoiced) * 100) : 0}%
              </p>
            </div>
            <div className="p-3 rounded-lg bg-primary-navy/10">
              <TrendingUp className="w-5 h-5 text-primary-navy" />
            </div>
          </div>
        </Card>
      </div>

      {/* Transaction Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Transaction History</CardTitle>
          <Button variant="secondary" size="sm">
            Export CSV
          </Button>
        </CardHeader>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-100">
                <th className="text-left text-xs font-medium text-neutral-600 uppercase tracking-wider p-4">
                  Date
                </th>
                <th className="text-left text-xs font-medium text-neutral-600 uppercase tracking-wider p-4">
                  Item #
                </th>
                <th className="text-left text-xs font-medium text-neutral-600 uppercase tracking-wider p-4">
                  Description
                </th>
                <th className="text-left text-xs font-medium text-neutral-600 uppercase tracking-wider p-4">
                  Type
                </th>
                <th className="text-right text-xs font-medium text-neutral-600 uppercase tracking-wider p-4">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-neutral-50 hover:bg-neutral-50 transition-colors"
                >
                  <td className="p-4 text-sm text-primary-charcoal">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="p-4 text-sm font-medium text-primary-charcoal">
                    {transaction.itemNumber}
                  </td>
                  <td className="p-4 text-sm text-neutral-600">
                    {transaction.description}
                  </td>
                  <td className="p-4">
                    {getTypeBadge(transaction.type)}
                  </td>
                  <td className={cn(
                    "p-4 text-sm font-semibold text-right",
                    transaction.amount < 0 ? "text-green-600" : "text-primary-charcoal"
                  )}>
                    {transaction.amount < 0 && "("}
                    {formatCurrency(Math.abs(transaction.amount))}
                    {transaction.amount < 0 && ")"}
                  </td>
                </motion.tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-neutral-50">
                <td colSpan={4} className="p-4 text-sm font-medium text-primary-charcoal">
                  Current Balance
                </td>
                <td className="p-4 text-right">
                  <span className={cn(
                    "text-lg font-bold",
                    outstandingBalance > 0 ? "text-amber-600" : "text-green-600"
                  )}>
                    {formatCurrency(outstandingBalance)}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </motion.div>
  )
}