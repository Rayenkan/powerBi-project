"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ChartData {
  category: string
  amount: number
}

export function ExpenseChart() {
  const [data, setData] = useState<ChartData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/transactions/by-category")
        const chartData = await response.json()

        // Normalize different possible response shapes into an array that
        // Recharts expects. The API usually returns an array of rows, but in
        // error cases it may return an object like { error: "..." } or a
        // wrapper { rows: [...] } depending on the DB client. Handle common
        // wrappers defensively so the chart never receives a non-array.
        let normalized: ChartData[] = []

        if (Array.isArray(chartData)) {
          normalized = chartData as ChartData[]
        } else if (chartData && Array.isArray((chartData as any).rows)) {
          normalized = (chartData as any).rows
        } else if (chartData && Array.isArray((chartData as any).result)) {
          normalized = (chartData as any).result
        } else if (chartData && Array.isArray((chartData as any).data)) {
          normalized = (chartData as any).data
        } else {
          console.error("Unexpected chart data shape:", chartData)
        }

        // Ensure amounts are numbers and categories are strings
        normalized = normalized.map((d: any) => ({
          category: String(d.category ?? "Unknown"),
          amount: Number(d.amount ?? 0),
        }))

        setData(normalized)
      } catch (error) {
        console.error("Failed to fetch chart data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50 p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Dépenses par Catégorie</h2>
      {loading ? (
        <div className="h-64 bg-slate-700/20 rounded animate-pulse" />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="category" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
              labelStyle={{ color: "#f1f5f9" }}
            />
            <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
