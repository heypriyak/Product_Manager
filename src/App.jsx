import React, { useEffect, useMemo, useState } from 'react'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'

const initialProducts = [
  { id: 1, name: 'Alpha Widget', price: 19.99, category: 'Gadgets', stock: 12, description: 'Small gadget' },
  { id: 2, name: 'Beta Tool', price: 29.5, category: 'Tools', stock: 5, description: 'Useful tool' },
  { id: 3, name: 'Gamma Device', price: 49.0, category: 'Devices', stock: 8, description: 'Device' },
  { id: 4, name: 'Delta Item', price: 9.99, category: 'Misc', stock: 20, description: '' },
  { id: 5, name: 'Epsilon Gear', price: 99.99, category: 'Gadgets', stock: 2, description: 'Premium gear' },
  { id: 6, name: 'Zeta Pack', price: 14.99, category: 'Packs', stock: 10, description: '' },
  { id: 7, name: 'Eta Kit', price: 24.0, category: 'Kits', stock: 7, description: 'Starter kit' },
  { id: 8, name: 'Theta Set', price: 39.0, category: 'Sets', stock: 4, description: '' },
  { id: 9, name: 'Iota Accessory', price: 4.5, category: 'Accessories', stock: 50, description: '' },
  { id: 10, name: 'Kappa Component', price: 12.75, category: 'Parts', stock: 15, description: '' }
]

export default function App() {
  const [products, setProducts] = useState(initialProducts)
  const [view, setView] = useState('table') // 'table' or 'card'
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 6
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false })

  function showToast(message, type = 'success') {
    setToast({ message, type, visible: true })
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000)
  }

  // debounce search 500ms
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search.trim()), 500)
    return () => clearTimeout(t)
  }, [search])

  const filtered = useMemo(() => {
    if (!debouncedSearch) return products
    const q = debouncedSearch.toLowerCase()
    return products.filter(p => p.name.toLowerCase().includes(q))
  }, [products, debouncedSearch])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  useEffect(() => { if (page > totalPages) setPage(totalPages) }, [totalPages])

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }, [filtered, page])

  function handleAdd(product) {
    const id = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1
    setProducts(prev => [{ ...product, id }, ...prev])
    setPage(1)
    showToast('Product added successfully', 'success')
  }

  function handleUpdate(updated) {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p))
    setEditing(null)
    showToast('Product updated', 'success')
  }

  function handleDelete(id, name) {
    const ok = window.confirm(`Delete product "${name}"? This cannot be undone.`)
    if (!ok) return
    setProducts(prev => prev.filter(p => p.id !== id))
    showToast('Product deleted', 'success')
  }

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(p) {
    setEditing(p)
    setShowForm(true)
  }

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Product Manager</h1>
          <p className="sub">Manage products — add, edit, search, and paginate</p>
        </div>

        <div className="controls">
          <input className="search" placeholder="Search products by name..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="view-toggle">
            <button onClick={() => setView('table')} className={view==='table'? 'active':''} aria-pressed={view==='table'}>List</button>
            <button onClick={() => setView('card')} className={view==='card'? 'active':''} aria-pressed={view==='card'}>Card</button>
          </div>
          <button className="primary" onClick={openAdd} aria-label="Add product">
            <span className="plus">+</span>
            Add Product
          </button>
        </div>
      </header>

      <main>
        <section className={`left ${view}-view`}>
          <ProductList products={paginated} view={view} onEdit={p => openEdit(p)} onDelete={handleDelete} />
          <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        </section>
      </main>

      <ProductForm show={showForm} onClose={() => { setShowForm(false); setEditing(null) }} onSubmit={product => { handleAdd(product); setShowForm(false) }} onUpdate={updated => { handleUpdate(updated); setShowForm(false) }} editing={editing} />
      {toast.visible && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          {toast.message}
        </div>
      )}
    </div>
  )
}
