'use client'

import { useState } from "react"
import axios from 'axios'

export default function CreateTableForm() {
  const [number, setNumber] = useState('')
  return (
    <form
      onSubmit={async (event) => {
        console.log('onSubmit')
        event.preventDefault()
        const converted = Number(number)
        await axios.post('/api/create-table', { number: converted })
      }}
    >
      <input
        className='input'
        placeholder="number"
        type='number'
        value={number}
        onChange={event => setNumber(event.target.value)}
      />
      <button className='btn' type='submit'>Submit</button>
    </form>
  )
}
