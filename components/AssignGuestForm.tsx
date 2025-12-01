'use client'
import { Guest, Table } from "@/generated/prisma/client"
import axios from "axios"
import { useState } from "react"

export default function AssignGuestForm (props: {
  guests: Guest[]
  tables: Table[]
}) {
  const [guestId, setGuestId] = useState('')
  const [tableId, setTableId] = useState('')
  const guestOptions = props.guests.map(guest => {
    return <option key={guest.id} value={guest.id}>{guest.name}</option>
  })
  const tableOptions = props.tables.map(table => {
    return <option key={table.id} value={table.id}>{table.number}</option>
  })
  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault()

        await axios.post('/api/assign-guest', { guestId, tableId })
      }}
    >
      <select
        className="select"
        value={guestId}
        onChange={(event) => setGuestId(event.target.value)}
      >
        <option disabled value=''>Pick a guest</option>
        {guestOptions}
      </select>
      <select
        className="select"
        value={tableId}
        onChange={(event) => setTableId(event.target.value)}
      >
        <option disabled value=''>Pick a table</option>
        {tableOptions}
      </select>
      <button className='btn'>Submit</button>
    </form>

  )
}