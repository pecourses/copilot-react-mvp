import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function FeedbackDetails () {
  const { id } = useParams()
  const [item, setItem] = useState(null)

  useEffect(() => {
    axios
      .get(`http://localhost:3001/feedbacks/${id}`)
      .then(r => setItem(r.data))
      .catch(() => {})
  }, [id])

  if (!item) return <div className='card'>Loading...</div>

  return (
    <div className='card'>
      <h2>
        {item.name} — Rating {item.rating}
      </h2>
      <div>
        <strong>Email:</strong> {item.email}
      </div>
      <div style={{ marginTop: 8 }}>{item.message}</div>
    </div>
  )
}
