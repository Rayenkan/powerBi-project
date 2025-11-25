import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL || "")

export async function GET() {
  try {
    const result = await sql`
      SELECT category, SUM(amount) as amount
      FROM transactions
      GROUP BY category
      ORDER BY amount DESC
    `

    return Response.json(result)
  } catch (error) {
    console.error("Database error:", error)
    return Response.json({ error: "Failed to fetch category data" }, { status: 500 })
  }
}
