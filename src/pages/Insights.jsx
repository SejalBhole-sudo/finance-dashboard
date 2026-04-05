import AnimatedPage from '../components/AnimatedPage'
import { useRole } from '../context/RoleContext'

function Insights() {
  const { transactions, darkMode } = useRole()

  const categoryTotals = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {})

  const highestCategory = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])[0]

  const monthlyTotals = transactions.reduce((acc, t) => {
    const month = new Date(t.date).toLocaleString('default', { month: 'long' })
    if (!acc[month]) acc[month] = { income: 0, expenses: 0 }
    if (t.type === 'income') acc[month].income += t.amount
    else acc[month].expenses += t.amount
    return acc
  }, {})

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
  const savingsRate = (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)

  const months = Object.entries(monthlyTotals)
  const mostActiveMonth = [...months].sort((a, b) => (b[1].income + b[1].expenses) - (a[1].income + a[1].expenses))[0][0]

  const bg = darkMode ? 'bg-gray-950' : 'bg-gray-100'
  const cardBg = darkMode ? 'bg-gray-900' : 'bg-white'
  const textPrimary = darkMode ? 'text-white' : 'text-gray-800'
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500'
  const theadClass = darkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-50 text-gray-600'
  const rowHover = darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
  const divider = darkMode ? 'divide-gray-700' : 'divide-gray-100'
  const borderBottom = darkMode ? 'border-gray-700' : 'border-gray-100'
  const progressBg = darkMode ? 'bg-gray-700' : 'bg-gray-100'

  return (
    <AnimatedPage>
      <div className={`p-8 min-h-screen ${bg}`}>
        <h2 className={`text-3xl font-bold mb-8 ${textPrimary}`}>Insights</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className={`${cardBg} rounded-xl p-8 shadow-md border-l-4 border-red-500`}>
            <p className={`text-base mb-2 ${textSecondary}`}>Highest Spending Category</p>
            <p className={`text-3xl font-bold ${textPrimary}`}>{highestCategory[0]}</p>
            <p className="text-red-500 text-lg font-semibold mt-2">₹{highestCategory[1].toLocaleString('en-IN')}</p>
          </div>
          <div className={`${cardBg} rounded-xl p-8 shadow-md border-l-4 border-green-500`}>
            <p className={`text-base mb-2 ${textSecondary}`}>Savings Rate</p>
            <p className={`text-3xl font-bold ${textPrimary}`}>{savingsRate}%</p>
            <p className="text-green-500 text-lg font-semibold mt-2">of total income saved</p>
          </div>
          <div className={`${cardBg} rounded-xl p-8 shadow-md border-l-4 border-blue-500`}>
            <p className={`text-base mb-2 ${textSecondary}`}>Most Active Month</p>
            <p className={`text-3xl font-bold ${textPrimary}`}>{mostActiveMonth}</p>
            <p className="text-blue-500 text-lg font-semibold mt-2">highest activity</p>
          </div>
        </div>

        <div className={`${cardBg} rounded-xl shadow-md overflow-hidden mb-8`}>
          <div className={`px-8 py-5 border-b ${borderBottom}`}>
            <h3 className={`text-xl font-semibold ${textPrimary}`}>Monthly Comparison</h3>
          </div>
          <table className="w-full">
            <thead className={`${theadClass} text-lg`}>
              <tr>
                <th className="text-left px-8 py-5">Month</th>
                <th className="text-right px-8 py-5">Income</th>
                <th className="text-right px-8 py-5">Expenses</th>
                <th className="text-right px-8 py-5">Net</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${divider}`}>
              {Object.entries(monthlyTotals).map(([month, data]) => (
                <tr key={month} className={`${rowHover} transition-colors`}>
                  <td className={`px-8 py-5 text-lg font-medium ${textPrimary}`}>{month}</td>
<td className="px-8 py-5 text-right text-lg text-green-500 font-semibold">+₹{data.income.toLocaleString('en-IN')}</td>
<td className="px-8 py-5 text-right text-lg text-red-500 font-semibold">-₹{data.expenses.toLocaleString('en-IN')}</td>
<td className={`px-8 py-5 text-right text-lg font-bold ${data.income - data.expenses >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    ₹{(data.income - data.expenses).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`${cardBg} rounded-xl shadow-md overflow-hidden`}>
          <div className={`px-8 py-5 border-b ${borderBottom}`}>
            <h3 className={`text-xl font-semibold ${textPrimary}`}>Spending by Category</h3>
          </div>
          <div className="p-8 flex flex-col gap-4">
            {Object.entries(categoryTotals)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div key={category}>
                  <div className="flex justify-between text-base mb-2">
                    <span className={`font-medium ${textPrimary}`}>{category}</span>
                    <span className={textSecondary}>₹{amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className={`w-full ${progressBg} rounded-full h-3`}>
                    <div
                      className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(amount / highestCategory[1]) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </AnimatedPage>
  )
}

export default Insights