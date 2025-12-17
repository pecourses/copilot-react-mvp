import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'

export default function Feedbacks () {
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [onlyHigh, setOnlyHigh] = useState(false)
  const [sortDesc, setSortDesc] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1', 10)

  useEffect(() => {
    setLoading(true)
    axios
      .get('http://localhost:3001/feedbacks')
      .then(r => {
        let data = r.data || []
        if (onlyHigh) data = data.filter(f => f.rating >= 4)
        data = data.sort((a, b) =>
          sortDesc ? b.rating - a.rating : a.rating - b.rating
        )
        setFeedbacks(data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [onlyHigh, sortDesc])

  const perPage = 5
  const total = feedbacks.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const shown = feedbacks.slice((page - 1) * perPage, page * perPage)

  return (
    <div>
      <div className='card'>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <h2>Feedbacks</h2>
          <div>
            <label style={{ marginRight: 8 }}>
              <input
                type='checkbox'
                checked={onlyHigh}
                onChange={e => setOnlyHigh(e.target.checked)}
              />{' '}
              only high rating
            </label>
            <button onClick={() => setSortDesc(s => !s)}>
              Sort by rating: {sortDesc ? 'desc' : 'asc'}
            </button>
          </div>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div>
            {shown.map(f => (
              <div key={f.id} className='card'>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <div>
                    <strong>{f.name}</strong>
                    <div style={{ color: '#555' }}>Rating: {f.rating}</div>
                    <div>{f.message}</div>
                  </div>
                  <div>
                    <Link to={`/feedbacks/${f.id}`}>Details</Link>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button
                disabled={page <= 1}
                onClick={() => setSearchParams({ page: String(page - 1) })}
              >
                Prev
              </button>
              <div>
                Page {page} / {pages}
              </div>
              <button
                disabled={page >= pages}
                onClick={() => setSearchParams({ page: String(page + 1) })}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
