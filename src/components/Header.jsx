import React, { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import axios from 'axios'

export default function Header () {
  const [quote, setQuote] = useState(null)
  const loc = useLocation()

  useEffect(() => {
    let mounted = true
    axios
      .get('https://dummyjson.com/quotes/random')
      .then(r => {
        if (mounted) setQuote(r.data && r.data.quote)
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [loc.pathname])

  return (
    <header>
      <div>
        <h1>
          <Link to='/'>Feedback Dashboard</Link>
        </h1>
        <div className='quote'>{quote || 'Collect user feedback, fast.'}</div>
      </div>
      <nav className='controls'>
        <Link to='/feedbacks'>All Feedbacks</Link>
        <Link to='/feedbacks/new'>Leave Feedback</Link>
      </nav>
    </header>
  )
}
