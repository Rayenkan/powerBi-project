import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL || "")

export async function GET() {
  try {
    const transactions = await sql`
      SELECT * FROM transactions 
      ORDER BY date DESC 
      LIMIT 100
    `
    return Response.json(transactions)
  } catch (error) {
    console.error("Database error:", error)
    return Response.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { description, amount, category, date } = await request.json()

    const result = await sql`
      INSERT INTO transactions (description, amount, category, date)
      VALUES (${description}, ${amount}, ${category}, ${date})
      RETURNING id, description, amount, category, date
    `

    return Response.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Database error:", error)
    return Response.json({ error: "Failed to create transaction" }, { status: 500 })
  }
}
