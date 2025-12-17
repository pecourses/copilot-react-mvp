import React from 'react'
import { Link } from 'react-router-dom'

export default function Home () {
  return (
    <div>
      <div className='card'>
        <h2>Feedback Dashboard — MVP</h2>
        <p>
          Collect and manage user feedback quickly. This MVP supports creating
          feedback, listing, filtering and sorting, and shows motivational
          quotes.
        </p>
        <Link to='/feedbacks/new'>
          <button>Залишити фідбек</button>
        </Link>
      </div>
    </div>
  )
}
