import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { Bell, ArrowUpRight, QrCode, Receipt, CreditCard, Sparkles, ChevronRight, UtensilsCrossed, ShoppingBag, Car } from 'lucide-react'

function AnimatedBalance() {
  const spring = useSpring(0, { stiffness: 50, damping: 20 })
  const display = useTransform(spring, (v) => {
    const num = Math.round(v)
    return '₹' + num.toLocaleString('en-IN')
  })
  const [displayValue, setDisplayValue] = useState('₹0')

  useEffect(() => {
    spring.set(124500)
    const unsubscribe = display.on('change', (v) => setDisplayValue(v))
    return unsubscribe
  }, [spring, display])

  return <span>{displayValue}</span>
}

const quickActions = [
  { icon: ArrowUpRight, label: 'Send' },
  { icon: QrCode, label: 'Scan' },
  { icon: Receipt, label: 'Bills' },
  { icon: CreditCard, label: 'Card' },
]

const spendingData = [
  { name: 'Dining', amount: '₹8,400', pct: 65, icon: UtensilsCrossed },
  { name: 'Shopping', amount: '₹6,200', pct: 48, icon: ShoppingBag },
  { name: 'Transport', amount: '₹3,100', pct: 24, icon: Car },
  { name: 'Bills', amount: '₹12,800', pct: 100, icon: Receipt },
]

const transactions = [
  { name: 'Swiggy', category: 'Food & Dining', amount: '₹450', time: '2h ago', color: '#F97316', icon: UtensilsCrossed },
  { name: 'Amazon', category: 'Shopping', amount: '₹2,199', time: 'Yesterday', color: '#F59E0B', icon: ShoppingBag },
  { name: 'Uber', category: 'Transport', amount: '₹280', time: 'Yesterday', color: '#14B8A6', icon: Car },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function HomePage() {
  return (
    <div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-lg font-semibold">{getGreeting()}, Ketan</span>
        <div className="flex items-center gap-3">
          <Bell size={20} className="text-[#8B8FA3]" />
          <div className="w-10 h-10 rounded-full bg-[#10B981] flex items-center justify-center text-sm font-semibold">
            KD
          </div>
        </div>
      </div>

      <div className="glass glow-emerald p-5 rounded-2xl mt-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#8B8FA3]">Total Balance</p>
            <p className="text-[36px] font-bold leading-tight mt-1">
              <AnimatedBalance />
            </p>
            <p className="text-xs text-[#34D399] mt-1">+₹2,400 today</p>
          </div>
          <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
            <svg width="64" height="64" className="absolute">
              <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
              <circle
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#10B981"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={`${0.6 * 2 * Math.PI * 27} ${2 * Math.PI * 27}`}
                transform="rotate(-90 32 32)"
              />
            </svg>
            <span className="text-[10px] text-center leading-tight text-[#8B8FA3]">Salary<br />3d</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', damping: 20 }}
        className="glass border-l-2 border-[#F59E0B] mt-4 p-4 rounded-xl flex items-center gap-3"
      >
        <Sparkles size={18} className="text-[#F59E0B] shrink-0" />
        <p className="text-sm flex-1">Restructure your HRA to save ₹4,200/mo</p>
        <ChevronRight size={16} className="text-[#8B8FA3] shrink-0" />
      </motion.div>

      <div className="mt-6 flex justify-around">
        {quickActions.map((action) => (
          <div key={action.label} className="flex flex-col items-center gap-2">
            <div className="glass rounded-full w-14 h-14 flex items-center justify-center">
              <action.icon size={20} className="text-[#10B981]" />
            </div>
            <span className="text-xs text-[#8B8FA3]">{action.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.15em] text-[#8B8FA3] mb-3">Spending This Month</p>
        <div className="flex flex-col gap-3">
          {spendingData.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 w-20">
                <item.icon size={12} className="text-[#8B8FA3] shrink-0" />
                <span className="text-xs text-[#8B8FA3]">{item.name}</span>
              </div>
              <div className="flex-1 h-2 rounded-full bg-white/[0.08]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-2 rounded-full bg-[#10B981]"
                />
              </div>
              <span className="text-xs font-medium w-16 text-right">{item.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.15em] text-[#8B8FA3] mb-3">Recent Transactions</p>
        <div className="flex flex-col">
          {transactions.map((tx, i) => (
            <div key={tx.name} className={`flex items-center gap-3 py-3 ${i < transactions.length - 1 ? 'border-b border-white/[0.06]' : ''}`}>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: tx.color + '20', color: tx.color }}
              >
                <tx.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{tx.name}</p>
                <p className="text-xs text-[#8B8FA3]">{tx.category}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-medium">{tx.amount}</p>
                <p className="text-xs text-[#8B8FA3]">{tx.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
