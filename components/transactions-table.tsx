"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

interface Transaction {
  id: string
  description: string
  amount: number
  category: string
  date: string
}

export function TransactionsTable() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      const response = await fetch("/api/transactions")
      const data = await response.json()
      setTransactions(data)
    } catch (error) {
      console.error("Failed to fetch transactions:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/transactions/${id}`, { method: "DELETE" })
      setTransactions(transactions.filter((t) => t.id !== id))
    } catch (error) {
      console.error("Failed to delete transaction:", error)
    }
  }

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Transactions</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une Transaction
        </Button>
      </div>

      {showForm && (
        <TransactionForm
          onSuccess={() => {
            setShowForm(false)
            fetchTransactions()
          }}
        />
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="px-4 py-3 text-left text-slate-300 font-semibold">Description</th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold">Catégorie</th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold">Montant</th>
              <th className="px-4 py-3 text-left text-slate-300 font-semibold">Date</th>
              <th className="px-4 py-3 text-center text-slate-300 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  Chargement des transactions...
                </td>
              </tr>
            ) : transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  Aucune transaction pour le moment
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition">
                  <td className="px-4 py-3 text-slate-200">{transaction.description}</td>
                  <td className="px-4 py-3">
                    <span className="px-3 py-1 bg-slate-700 text-slate-200 rounded-full text-xs">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-200 font-semibold">{Number(transaction.amount).toFixed(2)}€</td>
                  <td className="px-4 py-3 text-slate-400">{new Date(transaction.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(transaction.id)}
                      className="text-red-400 hover:text-red-300 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function TransactionForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    category: "Nourriture",
    date: new Date().toISOString().split("T")[0],
  })

  const categories = ["Nourriture", "Transport", "Loisirs", "Shopping", "Logement", "Santé", "Autres"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          amount: Number.parseFloat(formData.amount),
        }),
      })

      if (response.ok) {
        setFormData({ description: "", amount: "", category: "Nourriture", date: new Date().toISOString().split("T")[0] })
        onSuccess()
      }
    } catch (error) {
      console.error("Failed to add transaction:", error)
    }
  }

  return (
    <div className="bg-slate-700/50 rounded-lg p-4 mb-6 border border-slate-600">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded"
            required
          />
          <input
            type="number"
            placeholder="Montant"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded"
            step="0.01"
            required
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded"
            required
          />
        </div>
        <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
          Ajouter la Transaction
        </Button>
      </form>
    </div>
  )
}
