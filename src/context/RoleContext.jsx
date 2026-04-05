import { createContext, useContext, useState, useEffect } from 'react'
import { fetchTransactions, addTransactionApi, deleteTransactionApi } from '../api/transactionApi'

const AppContext = createContext()

export function RoleProvider({ children }) {
  const [role, setRole] = useState('viewer')
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions')
    return saved ? JSON.parse(saved) : []
  })
  const [darkMode, setDarkMode] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('transactions')
    if (!saved) {
      setLoading(true)
      fetchTransactions().then(data => {
        setTransactions(data)
        localStorage.setItem('transactions', JSON.stringify(data))
        setLoading(false)
      })
    }
  }, [])

  async function addTransaction(transaction) {
    const newTransaction = await addTransactionApi(transaction)
    const updated = [newTransaction, ...transactions]
    setTransactions(updated)
    localStorage.setItem('transactions', JSON.stringify(updated))
  }

  async function deleteTransaction(id) {
    await deleteTransactionApi(id)
    const updated = transactions.filter(t => t.id !== id)
    setTransactions(updated)
    localStorage.setItem('transactions', JSON.stringify(updated))
  }

  return (
    <AppContext.Provider value={{ role, setRole, transactions, addTransaction, deleteTransaction, darkMode, setDarkMode, loading }}>
      {children}
    </AppContext.Provider>
  )
}

export function useRole() {
  return useContext(AppContext)
}