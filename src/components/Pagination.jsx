import React from 'react'

export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null
  const pages = []
  for (let i = 1; i <= totalPages; i++) pages.push(i)
  return (
    <div className="pagination">
      <button onClick={() => onPage(Math.max(1, page-1))} disabled={page===1} className={page===1? 'disabled':''} aria-disabled={page===1}>Prev</button>
      {pages.map(n => (
        <button key={n} onClick={() => onPage(n)} className={n===page? 'active':''} aria-current={n===page? 'page': undefined}>{n}</button>
      ))}
      <button onClick={() => onPage(Math.min(totalPages, page+1))} disabled={page===totalPages} className={page===totalPages? 'disabled':''} aria-disabled={page===totalPages}>Next</button>
    </div>
  )
}
