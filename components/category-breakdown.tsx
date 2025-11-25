"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

interface CategoryData {
  category: string
  value: number
}

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899"]

export function CategoryBreakdown() {
  const [data, setData] = useState<CategoryData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/transactions/by-category")
        const categoryData = await response.json()
        setData(
          categoryData.map((item: any) => ({
            category: item.category,
            value: item.amount,
          })),
        )
      } catch (error) {
        console.error("Failed to fetch category data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50 p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Répartition par Catégorie</h2>
      {loading ? (
        <div className="h-64 bg-slate-700/20 rounded animate-pulse" />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ category, value }) => `${category}: ${value}€`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}€`} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
