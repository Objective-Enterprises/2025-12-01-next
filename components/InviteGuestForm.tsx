'use client'

import { useState } from "react"
import axios from 'axios'

export default function InviteGuestForm() {
  const [name, setName] = useState('')
  return (
    <form
      onSubmit={async (event) => {
        console.log('onSubmit')
        event.preventDefault()
        await axios.post('/api/invite-guest', { name })
      }}
    >
      <input
        className='input'
        placeholder="name"
        value={name}
        onChange={event => setName(event.target.value)}
      />
      <button className='btn' type='submit'>Submit</button>
    </form>
  )
}
