import React from 'react'

export default function Pagination({ current, totalResults, onChange, perPage = 10 }) {
  const totalPages = Math.max(1, Math.ceil(totalResults / perPage))
  const start = Math.max(1, current - 2)
  const end = Math.min(totalPages, current + 2)
  const pages = []
  for (let p = start; p <= end; p++) pages.push(p)

  if (totalResults === 0) return null

  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onChange(1)} disabled={current === 1}>« First</button>
      <button className="page-btn" onClick={() => onChange(current - 1)} disabled={current === 1}>‹ Prev</button>

      {start > 1 && <span className="dots">...</span>}
      {pages.map(p => (
        <button
          key={p}
          className={`page-btn ${p === current ? 'active' : ''}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      {end < totalPages && <span className="dots">...</span>}

      <button className="page-btn" onClick={() => onChange(current + 1)} disabled={current === totalPages}>Next ›</button>
      <button className="page-btn" onClick={() => onChange(totalPages)} disabled={current === totalPages}>Last »</button>
    </div>
  )
}
