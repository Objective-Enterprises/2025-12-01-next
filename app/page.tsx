import AssignGuestForm from "@/components/AssignGuestForm"
import CreateTableForm from "@/components/CreateTableForm"
import InviteGuestForm from "@/components/InviteGuestForm"
import { prisma } from "@/prisma/prisma"

export default async function Home() {
  const guests = await prisma.guest.findMany()
  const guestItems = guests.map(guest => {
    return (
      <li key={guest.id}>- {guest.name}</li>
    )
  })
  const tables = await prisma.table.findMany()
  const tableItems = tables.map(table => {
    return <div key={table.id}>- {table.number}</div>
  })
  const assignments = await prisma.assignment.findMany()
  const assignmentItems = assignments.map(assignment => {
    const guest = guests.find(guest => guest.id === assignment.guestId)
    const table = tables.find(table => table.id === assignment.tableId)
    return (
      <div key={assignment.id}>
        {guest?.name} - {table?.number}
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
