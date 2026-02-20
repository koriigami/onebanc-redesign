import { NavLink } from 'react-router-dom'
import { Home, CreditCard, QrCode, Star, MoreHorizontal } from 'lucide-react'

const tabs = [
  { to: '/', icon: Home, label: 'HOME' },
  { to: '/cards', icon: CreditCard, label: 'CARDS' },
  { to: '#', icon: QrCode, label: 'UPI', center: true },
  { to: '/rewards', icon: Star, label: 'REWARDS' },
  { to: '#', icon: MoreHorizontal, label: 'MORE' },
]

export default function BottomNav() {
  return (
    <div className="absolute bottom-0 left-0 right-0 glass-2 rounded-t-2xl px-3 pt-2 pb-7 flex items-end justify-around">
      {tabs.map((tab) => {
        if (tab.center) {
          return (
            <div key={tab.label} className="flex flex-col items-center -mt-4">
              <div className="w-14 h-14 rounded-full bg-[#10B981] flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                <tab.icon size={24} className="text-white" />
              </div>
              <span className="text-[10px] tracking-wider mt-1 text-[#10B981] uppercase">{tab.label}</span>
            </div>
          )
        }
        return (
          <NavLink
            key={tab.label}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 min-h-[44px] min-w-[44px] ${isActive ? 'text-[#10B981]' : 'text-[#8B8FA3]'}`
            }
          >
            <tab.icon size={20} />
            <span className="text-[10px] tracking-wider uppercase">{tab.label}</span>
          </NavLink>
        )
      })}
    </div>
  )
}
