"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { TrendingDown, TrendingUp, Calendar } from "lucide-react"

interface Stats {
  totalSpent: number
  monthlyAverage: number
  highestCategory: string
  transactionCount: number
}

export function StatsCards() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/transactions/stats")
        const data = await response.json()
        setStats({
          totalSpent: Number(data?.totalSpent) || 0,
          monthlyAverage: Number(data?.monthlyAverage) || 0,
          highestCategory: data?.highestCategory || "N/A",
          transactionCount: Number(data?.transactionCount) || 0,
        })
      } catch (error) {
        console.error("Failed to fetch stats:", error)
        setStats({
          totalSpent: 0,
          monthlyAverage: 0,
          highestCategory: "N/A",
          transactionCount: 0,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-slate-800/50 border-slate-700 h-32 animate-pulse" />
        ))}
      </div>
    )
  }

  const totalSpent = Number(stats?.totalSpent) || 0
  const monthlyAverage = Number(stats?.monthlyAverage) || 0
  const transactionCount = Number(stats?.transactionCount) || 0

  const statsData = [
    {
      label: "Total Dépensé",
      value: `${totalSpent.toFixed(2)}€`,
      icon: TrendingDown,
      color: "text-red-400",
    },
    {
      label: "Moyenne Mensuelle",
      value: `${monthlyAverage.toFixed(2)}€`,
      icon: Calendar,
      color: "text-blue-400",
    },
    {
      label: "Catégorie Principale",
      value: stats?.highestCategory || "N/A",
      icon: TrendingUp,
      color: "text-amber-400",
    },
    {
      label: "Transactions",
      value: transactionCount,
      icon: Calendar,
      color: "text-green-400",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <Icon className={`w-8 h-8 ${stat.color} opacity-80`} />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
