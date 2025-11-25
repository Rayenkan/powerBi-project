import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL || "")

export async function GET() {
  try {
    const totalResult = await sql`
      SELECT COALESCE(SUM(amount), 0) as total FROM transactions
    `

    const countResult = await sql`
      SELECT COUNT(*) as count FROM transactions
    `

    const categoryResult = await sql`
      SELECT category, SUM(amount) as total 
      FROM transactions 
      GROUP BY category 
      ORDER BY total DESC 
      LIMIT 1
    `

    const monthlyResult = await sql`
      SELECT COALESCE(AVG(monthly_total), 0) as average FROM (
        SELECT SUM(amount) as monthly_total
        FROM transactions
        GROUP BY DATE_TRUNC('month', date)
      ) monthly_sums
    `

    return Response.json({
      totalSpent: Number(totalResult[0]?.total) || 0,
      transactionCount: Number(countResult[0]?.count) || 0,
      highestCategory: categoryResult[0]?.category || "N/A",
      monthlyAverage: Number(monthlyResult[0]?.average) || 0,
    })
  } catch (error) {
    console.error("Database error:", error)
    return Response.json({
      totalSpent: 0,
      transactionCount: 0,
      highestCategory: "N/A",
      monthlyAverage: 0,
    })
  }
}
