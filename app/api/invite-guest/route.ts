import { prisma } from "@/prisma/prisma"
import { NextResponse } from "next/server"

export async function POST (request: Request) {
  const body = await request.json()

  const guest = await prisma.guest.create({
    data: { name: body.name }
  })

  return NextResponse.json({
    guest
  })
}