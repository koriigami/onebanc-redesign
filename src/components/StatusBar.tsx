import { Signal, Wifi, Battery } from 'lucide-react'

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-1 text-white text-xs font-semibold">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={14} />
        <Wifi size={14} />
        <Battery size={14} />
      </div>
    </div>
  )
}
