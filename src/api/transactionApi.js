import { transactions as mockData } from '../data/transactions'

// Simulates API delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function fetchTransactions() {
  await delay(800)
  return mockData
}

export async function addTransactionApi(transaction) {
  await delay(400)
  return { ...transaction, id: Date.now(), amount: Number(transaction.amount) }
}

export async function deleteTransactionApi(id) {
  await delay(300)
  return id
}