import React from 'react'

export default function ProductList({ products, view, onEdit, onDelete }) {
  if (view === 'table') {
    return (
      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="name-cell">
                <div className="avatar">{p.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
                <div className="name-wrap">
                  <div className="name-title">{p.name}</div>
                  <div className="name-sub muted">{p.description || ''}</div>
                </div>
              </td>
              <td>${p.price.toFixed(2)}</td>
              <td><span className="badge">{p.category}</span></td>
              <td>{p.stock}</td>
              <td>
                <div className="actions">
                  <button type="button" className="icon" aria-label={`Edit ${p.name}`} onClick={() => onEdit(p)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <button type="button" className="icon danger" aria-label={`Delete ${p.name}`} onClick={() => onDelete(p.id, p.name)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="5">
                <div className="empty">No products found</div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    )
  }

  return (
    <div className="card-grid" role="list">
      {products.map(p => (
        <div className="card" key={p.id} role="article" aria-label={p.name}>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <div className="avatar large">{p.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
            <div style={{flex:1}}>
              <h3 style={{margin:0}}>{p.name}</h3>
              <div className="muted" style={{fontSize:13,marginTop:6}}>{p.category} • ${p.price.toFixed(2)}</div>
            </div>
            <div className="badge small">{p.category}</div>
          </div>
          <div className="desc" style={{marginTop:10}}>{p.description || '—'}</div>
          <div className="card-actions">
            <button type="button" className="icon" aria-label={`Edit ${p.name}`} onClick={() => onEdit(p)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button type="button" className="icon danger" aria-label={`Delete ${p.name}`} onClick={() => onDelete(p.id, p.name)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 6v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      ))}
      {products.length === 0 && (
        <div className="empty" role="status">No products found</div>
      )}
    </div>
  )
}
