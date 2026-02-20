import { useState, useEffect, useRef, useCallback } from 'react'
import type React from 'react'
import { Settings, Lock, Unlock, Snowflake, SlidersHorizontal, Globe, UtensilsCrossed, ShoppingBag, Car, Receipt, MoreHorizontal, Plus } from 'lucide-react'

const REAL_NUMBER = '4532 8721 0094 3268'
const REAL_CVV = '847'
const REAL_EXPIRY = '12/28'
const HIDDEN_NUMBER = '•••• •••• •••• ••••'

const donutSegments = [
  { name: 'Dining', amount: '₹8,400', color: '#10B981', pct: 28, icon: UtensilsCrossed },
  { name: 'Shopping', amount: '₹6,200', color: '#F59E0B', pct: 21, icon: ShoppingBag },
  { name: 'Transport', amount: '₹3,100', color: '#14B8A6', pct: 10, icon: Car },
  { name: 'Bills', amount: '₹12,800', color: '#6366F1', pct: 33, icon: Receipt },
  { name: 'Other', amount: '₹2,500', color: '#8B8FA3', pct: 8, icon: MoreHorizontal },
]

const transactions = [
  { name: 'Swiggy', category: 'Food & Dining', amount: '₹450', time: '2h ago', color: '#F97316', icon: UtensilsCrossed },
  { name: 'Amazon', category: 'Shopping', amount: '₹2,199', time: 'Yesterday', color: '#F59E0B', icon: ShoppingBag },
  { name: 'Uber', category: 'Transport', amount: '₹280', time: 'Yesterday', color: '#14B8A6', icon: Car },
]

function randomChars() {
  const chars = '0123456789ABCDEF'
  return Array.from({ length: 19 }, (_, i) => (i % 5 === 4 ? ' ' : chars[Math.floor(Math.random() * chars.length)])).join('')
}

export default function CardsPage() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [revealState, setRevealState] = useState<'hidden' | 'decrypting' | 'revealed'>('hidden')
  const [displayNumber, setDisplayNumber] = useState(HIDDEN_NUMBER)
  const [frozen, setFrozen] = useState(false)
  const [limits, setLimits] = useState(false)
  const [international, setInternational] = useState(false)
  const [glowPulse, setGlowPulse] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -15
    const y = ((clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 15
    setTilt({ x: Math.max(-15, Math.min(15, x)), y: Math.max(-15, Math.min(15, y)) })
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY)
  }, [handleMove])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    handleMove(touch.clientX, touch.clientY)
  }, [handleMove])

  const resetTilt = useCallback(() => setTilt({ x: 0, y: 0 }), [])

  useEffect(() => {
    if (revealState === 'decrypting') {
      let count = 0
      const interval = setInterval(() => {
        setDisplayNumber(randomChars())
        count++
        if (count >= 8) {
          clearInterval(interval)
          setDisplayNumber(REAL_NUMBER)
          setRevealState('revealed')
          setGlowPulse(true)
          setTimeout(() => setGlowPulse(false), 600)
        }
      }, 100)
      return () => clearInterval(interval)
    }
    if (revealState === 'revealed') {
      timerRef.current = setTimeout(() => {
        setRevealState('hidden')
        setDisplayNumber(HIDDEN_NUMBER)
      }, 5000)
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current)
      }
    }
  }, [revealState])

  const handleRevealClick = () => {
    if (revealState === 'hidden') {
      setRevealState('decrypting')
    } else if (revealState === 'revealed') {
      setRevealState('hidden')
      setDisplayNumber(HIDDEN_NUMBER)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }

  const circumference = 2 * Math.PI * 50

  return (
    <div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xl font-bold">Your Card</span>
        <Settings size={20} className="text-[#8B8FA3]" />
      </div>

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onTouchMove={handleTouchMove}
        onTouchEnd={resetTilt}
        className="w-full aspect-[1.7/1] mx-auto mt-4 relative"
        style={{ perspective: '1000px' }}
      >
        <div
          className={`w-full h-full rounded-2xl p-5 relative flex flex-col justify-between transition-shadow duration-300 ${glowPulse ? 'shadow-[0_0_30px_rgba(16,185,129,0.5)]' : 'shadow-[0_0_24px_rgba(16,185,129,0.15),0_8px_32px_rgba(0,0,0,0.5)]'}`}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transition: 'transform 0.1s ease-out',
            background: 'linear-gradient(135deg, #1a2820 0%, #141F1A 50%, #0f1a14 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
          }}
        >
          <div>
            <span className="font-bold text-sm tracking-wide">OneBanc</span>
            <div className="w-10 h-[28px] rounded-md bg-[#F59E0B]/30 mt-2 flex flex-col justify-center gap-[3px] px-1.5">
              <div className="h-[1px] bg-[#F59E0B]/60" />
              <div className="h-[1px] bg-[#F59E0B]/60" />
              <div className="h-[1px] bg-[#F59E0B]/60" />
            </div>
          </div>

          <p className="text-xl tracking-[0.25em] text-white/70 text-center font-mono my-3">
            {displayNumber}
          </p>

          <div className="flex items-end justify-between">
            <div>
              <span className="text-[10px] text-[#8B8FA3] block">CARDHOLDER</span>
              <span className="text-xs tracking-[0.15em] font-medium">KETAN DAMLE</span>
            </div>
            {revealState === 'revealed' ? (
              <div className="flex gap-4 text-xs text-[#8B8FA3]">
                <div><span className="text-[10px] block">EXPIRES</span>{REAL_EXPIRY}</div>
                <div><span className="text-[10px] block">CVV</span>{REAL_CVV}</div>
              </div>
            ) : (
              <span className="font-bold text-sm tracking-wider opacity-60">VISA</span>
            )}
          </div>

          {frozen && (
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-blue-200/10 backdrop-blur-sm rounded-2xl transition-all duration-300" />
          )}
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mt-3">
        <div className="w-2 h-2 rounded-full bg-[#10B981]" />
        <div className="w-2 h-2 rounded-full bg-white/[0.15]" />
      </div>

      <div className="mt-3 flex justify-center">
        <button
          onClick={handleRevealClick}
          className="glass rounded-full px-6 py-3 flex items-center gap-2 text-sm min-h-[44px]"
        >
          {revealState === 'hidden' ? <Lock size={16} /> : <Unlock size={16} />}
          {revealState === 'hidden' ? 'Reveal Details' : revealState === 'decrypting' ? 'Decrypting...' : 'Hide Details'}
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-4">
        {[
          { icon: Snowflake, label: 'Freeze', active: frozen, toggle: () => setFrozen(!frozen) },
          { icon: SlidersHorizontal, label: 'Limits', active: limits, toggle: () => setLimits(!limits) },
          { icon: Globe, label: 'International', active: international, toggle: () => setInternational(!international) },
        ].map((ctrl) => (
          <button
            key={ctrl.label}
            onClick={ctrl.toggle}
            className={`glass rounded-full px-4 py-2.5 flex items-center gap-2 text-xs min-h-[44px] transition-colors duration-200 ${
              ctrl.active ? 'bg-[#10B981]/20 border-[#10B981]/50 text-[#10B981]' : ''
            }`}
          >
            <ctrl.icon size={16} />
            {ctrl.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex justify-center">
        <button className="glass rounded-full px-4 py-2 flex items-center gap-2 text-xs text-[#8B8FA3] min-h-[36px]">
          <Plus size={14} />
          Add Card
        </button>
      </div>

      <div className="mt-5">
        <p className="text-[11px] uppercase tracking-[0.15em] text-[#8B8FA3] mb-4">Spending Breakdown</p>
        <div className="flex items-center gap-5">
          <svg width="130" height="130" viewBox="0 0 120 120">
            {donutSegments.reduce<{ elements: React.ReactNode[]; offset: number }>(
              (acc, seg) => {
                const segLength = (seg.pct / 100) * circumference
                const gap = 4
                const el = (
                  <circle
                    key={seg.name}
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="10"
                    strokeDasharray={`${Math.max(segLength - gap, 1)} ${circumference - Math.max(segLength - gap, 1)}`}
                    strokeDashoffset={-acc.offset}
                    transform="rotate(-90 60 60)"
                  />
                )
                return { elements: [...acc.elements, el], offset: acc.offset + segLength }
              },
              { elements: [], offset: 0 }
            ).elements}
            <text x="60" y="56" textAnchor="middle" fill="#F0F0F0" fontSize="16" fontWeight="bold">₹33K</text>
            <text x="60" y="72" textAnchor="middle" fill="#8B8FA3" fontSize="10">total</text>
          </svg>
          <div className="flex flex-col gap-2.5">
            {donutSegments.map((seg) => (
              <div key={seg.name} className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: seg.color + '20' }}>
                  <seg.icon size={10} style={{ color: seg.color }} />
                </div>
                <span className="text-[#8B8FA3] w-16">{seg.name}</span>
                <span className="font-medium">{seg.amount}</span>
              </div>
            ))}
          </div>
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
