import { DashboardHeader } from "@/components/dashboard-header";
import { StatsCards } from "@/components/stats-cards";
import { ExpenseChart } from "@/components/expense-chart";
import { CategoryBreakdown } from "@/components/category-breakdown";
import { TransactionsTable } from "@/components/transactions-table";
import { MonthlyTrends } from "@/components/monthly-trends";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <DashboardHeader />

        <div className="grid gap-6">
          <StatsCards />

          <ExpenseChart />

          <MonthlyTrends />

          <TransactionsTable />
        </div>
      </div>
    </div>
  );
}
