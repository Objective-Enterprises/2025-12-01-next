import AssignGuestForm from "@/components/AssignGuestForm"
import CreateTableForm from "@/components/CreateTableForm"
import InviteGuestForm from "@/components/InviteGuestForm"
import { prisma } from "@/prisma/prisma"
import Link from "next/link"

export default async function Home() {
  const guests = await prisma.guest.findMany({
    include: {
      assignments: true
    }
  })
  const guestItems = guests.map(guest => {
    const url = `/guest/${guest.id}`
    return (
      <Link href={url} key={guest.id}>
        <li>- {guest.name}</li>
      </Link>
    )
  })
  const tables = await prisma.table.findMany()
  const tableItems = tables.map(table => {
    return <div key={table.id}>- {table.number}</div>
  })
  const assignments = await prisma.assignment.findMany({
    include: { 
      guest: true,
      table: true
    }
  })
  const assignmentItems = assignments.map(assignment => {
    return (
      <div key={assignment.id}>
        {assignment.guest.name} - {assignment.table.number}
      </div>
    )
  })
  return (
    <>
      <h2 className='text-3xl my-2'>Invite Guest</h2>
      <InviteGuestForm />
      <ul className='my-2'>
        {guestItems}
      </ul>
  

      <h2 className='text-3xl my-2'>Create Table</h2>
      <CreateTableForm />
      <ul className='my-2'>
        {tableItems}
      </ul>

      <h2 className='text-3xl my-2'>Assign Guest</h2>
      <AssignGuestForm
        guests={guests}
        tables={tables}
      />
      <ul className='my-2'>
        {assignmentItems}
      </ul>
    </>
  )
}
