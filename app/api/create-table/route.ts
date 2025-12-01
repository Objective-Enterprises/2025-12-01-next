import { prisma } from "@/prisma/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function POST (request: Request) {
  const body = await request.json()

  const table = await prisma.table.create({
    data: {
      number: body.number
    }
  })

  return NextResponse.json({ table })
}