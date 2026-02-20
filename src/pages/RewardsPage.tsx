import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, TrendingUp, HeartPulse, Plane, ShoppingCart, Bike, Package, Tag, PlaneTakeoff } from 'lucide-react'

const tabs = ['All', 'Cashback', 'Employee Perks', 'Partner Offers']

const rewards = [
  { title: 'Free Health Checkup', brand: 'Apollo', color: '#10B981', pts: '2,000 pts', icon: HeartPulse, badge: 'new' as const },
  { title: '15% off Flights', brand: 'EaseMyTrip', color: '#3B82F6', pts: '1,500 pts', icon: Plane, badge: null },
  { title: '₹200 off Groceries', brand: 'BigBasket', color: '#22C55E', pts: '800 pts', icon: ShoppingCart, badge: null },
  { title: 'Free Delivery Week', brand: 'Swiggy', color: '#F97316', pts: '500 pts', icon: Bike, badge: 'expiring' as const },
  { title: '5% Cashback', brand: 'Amazon', color: '#F59E0B', pts: '1,200 pts', icon: Package, badge: 'new' as const },
  { title: '₹500 off Electronics', brand: 'Flipkart', color: '#3B82F6', pts: '3,000 pts', icon: Tag, badge: null },
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

function AnimatedPoints() {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    const target = 12450
    const duration = 1000
    const steps = 60
    const increment = target / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= target) {
        setDisplay(target)
        clearInterval(interval)
      } else {
        setDisplay(Math.round(current))
      }
    }, duration / steps)
    return () => clearInterval(interval)
  }, [])
  return <span>{display.toLocaleString('en-IN')}</span>
}

export default function RewardsPage() {
  const [activeTab, setActiveTab] = useState('All')

  return (
    <div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xl font-bold">Rewards</span>
        <SlidersHorizontal size={20} className="text-[#8B8FA3]" />
      </div>

      <div className="mt-4 bg-gradient-to-r from-[#10B981] to-[#F59E0B] p-[1px] rounded-2xl">
        <div className="bg-[#0A0F0D] rounded-2xl p-5 relative overflow-hidden">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-[#F59E0B] rounded-full"
              style={{
                top: `${20 + i * 15}%`,
                right: `${10 + i * 12}%`,
                animation: `particle-float 2s ease-in-out ${i * 0.4}s infinite`,
              }}
            />
          ))}
          <div className="flex items-baseline">
            <span className="text-[40px] font-bold leading-tight">
              <AnimatedPoints />
            </span>
            <span className="text-lg text-[#8B8FA3] ml-1">pts</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-xs text-[#8B8FA3]">Silver</span>
            <div className="flex-1 h-2 rounded-full bg-white/[0.08]">
              <div className="h-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#F59E0B] w-[70%]" />
            </div>
            <span className="text-xs text-[#8B8FA3]">Gold</span>
          </div>
          <p className="text-xs text-[#8B8FA3] mt-1 text-center">2,550 pts to Gold</p>
        </div>
      </div>

      <div className="mt-3 glass rounded-xl px-4 py-2 inline-flex items-center gap-2">
        <TrendingUp size={14} className="text-[#34D399]" />
        <span className="text-xs">+1,240 pts this month</span>
      </div>

      <div className="mt-5 flex gap-4 overflow-x-auto relative">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative text-sm whitespace-nowrap pb-2 transition-colors ${
              activeTab === tab ? 'text-[#10B981]' : 'text-[#8B8FA3]'
            }`}
          >
            {tab}
            <AnimatePresence>
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#10B981] rounded-full"
                />
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mt-5 grid grid-cols-2 gap-3"
      >
        {rewards.map((reward) => (
          <motion.div key={reward.title} variants={itemVariants} className="rounded-xl p-4 relative" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(16px)' }}>
            {reward.badge === 'new' && (
              <span className="absolute top-3 right-3 bg-[#10B981]/10 text-[#10B981] text-[9px] font-semibold px-2 py-0.5 rounded-full">New</span>
            )}
            {reward.badge === 'expiring' && (
              <span className="absolute top-3 right-3 bg-red-500/10 text-red-400 text-[9px] font-semibold px-2 py-0.5 rounded-full">Expiring</span>
            )}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: reward.color + '20', color: reward.color }}
            >
              <reward.icon size={18} />
            </div>
            <p className="text-sm font-medium mt-2 leading-snug">{reward.title}</p>
            <p className="text-[11px] text-[#8B8FA3] mt-0.5">{reward.brand}</p>
            <div className="rounded-full px-2.5 py-1 text-[11px] inline-block mt-2 bg-white/[0.08] text-[#10B981] font-medium">{reward.pts}</div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-5 bg-gradient-to-r from-[#F59E0B] to-[#10B981] p-[1px] rounded-2xl glow-gold">
        <div className="bg-[#0A0F0D] rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] tracking-[0.2em] text-[#F59E0B] uppercase">Featured</p>
            <PlaneTakeoff size={16} className="text-[#F59E0B]/60" />
          </div>
          <p className="text-lg font-semibold mt-1">Airport Lounge Access</p>
          <p className="text-[#8B8FA3] text-sm mt-1">5,000 pts</p>
          <button className="mt-3 bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] text-black font-bold py-2.5 px-8 rounded-xl text-sm shadow-[0_0_16px_rgba(245,158,11,0.3)]">
            Redeem Now
          </button>
        </div>
      </div>
    </div>
  )
}
