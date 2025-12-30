import React, { useEffect, useState } from 'react'

const empty = { name: '', price: '', category: '', stock: '', description: '' }

export default function ProductForm({ show, onClose, onSubmit, editing, onUpdate }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editing) setForm({ ...editing })
    else setForm(empty)
  }, [editing])

  useEffect(() => {
    if (!show) setErrors({})
  }, [show])

  function validate(values) {
    const e = {}
    if (!values.name || !values.name.trim()) e.name = 'Name is required'
    if (values.price === '' || isNaN(Number(values.price))) e.price = 'Price is required and must be a number'
    if (!values.category || !values.category.trim()) e.category = 'Category is required'
    if (values.stock !== '' && isNaN(Number(values.stock))) e.stock = 'Stock must be a number'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const v = { ...form, price: Number(form.price), stock: form.stock === '' ? 0 : Number(form.stock) }
    const eobj = validate(v)
    setErrors(eobj)
    if (Object.keys(eobj).length) return
    if (editing) onUpdate(v)
    else onSubmit(v)
    setForm(empty)
  }

  if (!show) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-header">
          <h2>{editing ? 'Edit Product' : 'Add Product'}</h2>
          <button className="close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <label>Name *</label>
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <div className="error">⚠️ {errors.name}</div>}

          <label>Price *</label>
          <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} />
          {errors.price && <div className="error">⚠️ {errors.price}</div>}

          <label>Category *</label>
          <input name="category" value={form.category} onChange={handleChange} />
          {errors.category && <div className="error">⚠️ {errors.category}</div>}

          <label>Stock</label>
          <input name="stock" type="number" value={form.stock} onChange={handleChange} />
          {errors.stock && <div className="error">⚠️ {errors.stock}</div>}

          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} />

          <div className="form-actions">
            <button type="submit" className="primary">{editing ? 'Save Changes' : 'Create Product'}</button>
            <button type="button" className="ghost" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
