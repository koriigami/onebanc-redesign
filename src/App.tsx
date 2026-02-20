import { Routes, Route } from 'react-router-dom'
import StatusBar from './components/StatusBar'
import BottomNav from './components/BottomNav'
import HomePage from './pages/HomePage'
import CardsPage from './pages/CardsPage'
import RewardsPage from './pages/RewardsPage'

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#050808]">
      <div className="w-[390px] h-[844px] mx-auto relative overflow-hidden rounded-[44px] border border-white/[0.10] bg-[#0A0F0D] shadow-[0_0_80px_rgba(0,0,0,0.8)]">
        <StatusBar />
        <div className="overflow-y-auto h-[calc(100%-40px)] pb-24 px-6 pt-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cards" element={<CardsPage />} />
            <Route path="/rewards" element={<RewardsPage />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </div>
  )
}

export default App
