import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { RoleProvider, useRole } from './context/RoleContext'
import { AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import Loader from './components/Loader'
import { useState } from 'react'

function AppInner() {
  const { darkMode, loading } = useRole()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  if (loading) return <Loader />

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950">

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <div className="w-72 sticky top-0 h-screen">
            <Sidebar />
          </div>
        </div>

        {/* Mobile sidebar */}
        <div className={`fixed inset-y-0 left-0 z-30 w-72 transition-transform duration-300 lg:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile topbar */}
          <div className="lg:hidden flex items-center gap-4 bg-white dark:bg-gray-900 px-4 py-3 shadow-sm">
            <button onClick={() => setSidebarOpen(true)} className="text-gray-600 dark:text-gray-300 text-2xl">☰</button>
            <h1 className="text-lg font-bold text-blue-600">💰 FinanceApp</h1>
          </div>

          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/insights" element={<Insights />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>

      </div>
    </div>
  )
}

function App() {
  return (
    <RoleProvider>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </RoleProvider>
  )
}

export default App