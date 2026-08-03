import { useState } from 'react'
import './AddItemForm.css'

const CATEGORY_SUGGESTIONS = ['Camera', 'Laptop', 'Tool', 'Audio', 'Other']

export function AddItemForm({ onAdd }) {
  const [itemName, setItemName] = useState('')
  const [category, setCategory] = useState('')
  const [conditionNotes, setConditionNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!itemName.trim()) return

    setSubmitting(true)
    setError(null)
    try {
      await onAdd({
        item_name: itemName.trim(),
        category: category.trim() || null,
        condition_notes: conditionNotes.trim() || null,
      })
      setItemName('')
      setCategory('')
      setConditionNotes('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <div className="add-item-form__row">
        <input
          type="text"
          placeholder="Item name (e.g. Canon R5)"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          required
        />
        <input
          type="text"
          list="category-suggestions"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <datalist id="category-suggestions">
          {CATEGORY_SUGGESTIONS.map((c) => (
            <option value={c} key={c} />
          ))}
        </datalist>
        <button type="submit" disabled={submitting || !itemName.trim()}>
          {submitting ? 'Adding…' : 'Register item'}
        </button>
      </div>
      <textarea
        placeholder="Condition notes (optional)"
        value={conditionNotes}
        onChange={(e) => setConditionNotes(e.target.value)}
        rows={2}
      />
      {error && <div className="add-item-form__error">{error}</div>}
    </form>
  )
}
