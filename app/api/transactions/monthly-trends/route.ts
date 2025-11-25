import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL || "")

export async function GET() {
  try {
    const result = await sql`
      SELECT 
        TO_CHAR(DATE_TRUNC('month', date), 'Mon YYYY') as month,
        SUM(amount) as amount
      FROM transactions
      GROUP BY DATE_TRUNC('month', date)
      ORDER BY DATE_TRUNC('month', date) ASC
    `

    return Response.json(
      result.map((row: any) => ({
        month: row.month,
        amount: Number.parseFloat(row.amount),
      })),
    )
  } catch (error) {
    console.error("Database error:", error)
    return Response.json({ error: "Failed to fetch trend data" }, { status: 500 })
  }
}
