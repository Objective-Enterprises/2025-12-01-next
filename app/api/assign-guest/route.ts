import { prisma } from "@/prisma/prisma"
import { NextResponse } from "next/server"

export async function POST (request: Request) {
  const body = await request.json()

  const assignment = await prisma.assignment.create({
    data: {
      guestId: body.guestId,
      tableId: body.tableId
    }
  })

  return NextResponse.json({ assignment })
}