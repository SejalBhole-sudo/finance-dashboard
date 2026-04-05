import { motion } from 'framer-motion'
import Charts from '../components/Charts'
import AnimatedPage from '../components/AnimatedPage'
import { useRole } from '../context/RoleContext'

function Dashboard() {
  const { transactions, darkMode } = useRole()

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  const cards = [
    { label: "Total Balance", amount: balance, color: "bg-blue-600", icon: "💰" },
    { label: "Total Income", amount: totalIncome, color: "bg-green-600", icon: "📈" },
    { label: "Total Expenses", amount: totalExpenses, color: "bg-red-500", icon: "📉" },
  ]

  const bg = darkMode ? 'bg-gray-950' : 'bg-gray-100'
  const textPrimary = darkMode ? 'text-white' : 'text-gray-800'

  return (
    <AnimatedPage>
      <div className={`p-8 min-h-screen ${bg}`}>
        <h2 className={`text-3xl font-bold mb-8 ${textPrimary}`}>Dashboard Overview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${card.color} text-white rounded-xl p-8 shadow-md`}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-base font-medium opacity-80">{card.label}</span>
                <span className="text-3xl">{card.icon}</span>
              </div>
              <div className="text-4xl font-bold">
                ₹{card.amount.toLocaleString('en-IN')}
              </div>
            </motion.div>
          ))}
        </div>

        <Charts />
      </div>
    </AnimatedPage>
  )
}

export default Dashboard