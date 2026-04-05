import { useState } from 'react'
import { useRole } from '../context/RoleContext'
import AnimatedPage from '../components/AnimatedPage'
import { exportToCSV } from '../utils/exportCsv'

function Transactions() {
  const { role, transactions, addTransaction, deleteTransaction, darkMode } = useRole()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ date: '', amount: '', type: 'expense', category: '', description: '' })

  const filtered = transactions
    .filter(t => filter === 'all' || t.type === filter)
    .filter(t =>
      t.description.toLowerCase().includes(search.toLowerCase()) ||
      t.category.toLowerCase().includes(search.toLowerCase())
    )

  function handleAdd() {
    if (!form.date || !form.amount || !form.category || !form.description) return
    addTransaction(form)
    setForm({ date: '', amount: '', type: 'expense', category: '', description: '' })
    setShowForm(false)
  }

  const bg = darkMode ? 'bg-gray-950' : 'bg-gray-100'
  const cardBg = darkMode ? 'bg-gray-900' : 'bg-white'
  const textPrimary = darkMode ? 'text-white' : 'text-gray-800'
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-500'
  const inputClass = `px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-800'}`
  const theadClass = darkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-50 text-gray-600'
  const rowHover = darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
  const divider = darkMode ? 'divide-gray-700' : 'divide-gray-100'

  return (
    <AnimatedPage>
      <div className={`p-6 min-h-screen ${bg}`}>
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-2xl font-bold ${textPrimary}`}>Transactions</h2>
          <div className="flex gap-3">
            <button
              onClick={() => exportToCSV(filtered)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              ⬇ <span>Export CSV</span>
            </button>
            {role === 'admin' && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                ➕ <span>Add Transaction</span>
              </button>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center mb-6">
</div>

        {role === 'admin' && showForm && (
          <div className={`${cardBg} rounded-xl p-6 shadow-md mb-6 grid grid-cols-2 gap-4`}>
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className={inputClass} />
            <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className={inputClass} />
            <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className={inputClass}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input type="text" placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className={inputClass} />
            <input type="text" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className={`${inputClass} col-span-2`} />
            <div className="col-span-2 flex gap-3">
              <button onClick={handleAdd} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">Save</button>
              <button onClick={() => setShowForm(false)} className={`px-6 py-2 rounded-lg transition-colors font-medium ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Cancel</button>
            </div>
          </div>
        )}

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={`flex-1 ${inputClass}`}
          />
          <select value={filter} onChange={e => setFilter(e.target.value)} className={inputClass}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg">No transactions found</p>
          </div>
        ) : (
          <div className={`${cardBg} rounded-xl shadow-md overflow-hidden`}>
            <table className="w-full">
              <thead className={`${theadClass} text-sm`}>
                <tr>
                  <th className="text-left px-6 py-4">Date</th>
                  <th className="text-left px-6 py-4">Description</th>
                  <th className="text-left px-6 py-4">Category</th>
                  <th className="text-left px-6 py-4">Type</th>
                  <th className="text-right px-6 py-4">Amount</th>
                  {role === 'admin' && <th className="text-center px-6 py-4">Actions</th>}
                </tr>
              </thead>
              <tbody className={`divide-y ${divider}`}>
                {filtered.map(t => (
                  <tr key={t.id} className={`${rowHover} transition-colors`}>
                    <td className={`px-6 py-4 text-sm ${textSecondary}`}>{new Date(t.date).toLocaleDateString('en-IN')}</td>
                    <td className={`px-6 py-4 text-sm ${textPrimary}`}>{t.description}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{t.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-semibold ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4 text-center">
                        <button onClick={() => deleteTransaction(t.id)} className="text-red-500 hover:text-red-400 text-sm font-medium">Delete</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AnimatedPage>
  )
}

export default Transactions