import { prisma } from "@/prisma/prisma"

export default async function GuestPage(props: {
  params: Promise<{ guestId: string }>
}) {
  const params = await props.params
  const guest = await prisma.guest.findUnique({
    where: { id: params.guestId },
    include: {
      assignments: {
        include: {
          table: true
        }
      }
    }
  })
  console.log('guest', JSON.stringify(guest, null, 2))

  const tableItems = guest?.assignments.map(assignment => {
    return (
      <div key={assignment.id}>
        - {assignment.table.number}
      </div>
    )
  })

  return (
    <div>
      <div className='text-3xl'>
        Guest {guest?.name}
      </div>

      <h3 className='text-2xl mt-4'>Tables</h3>
      {tableItems}
    </div>
  )
}