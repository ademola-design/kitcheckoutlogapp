import { useState } from 'react'
import './Modal.css'

export function ReturnModal({ item, onClose, onSubmit }) {
  const [returnCondition, setReturnCondition] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await onSubmit(item.id, { return_condition: returnCondition.trim() })
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Return {item.item_name}</h2>
        <p className="modal-card__subtitle">
          Currently with {item.borrower_name}. This will mark it available again.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="return-condition">Condition on return</label>
            <textarea
              id="return-condition"
              value={returnCondition}
              onChange={(e) => setReturnCondition(e.target.value)}
              rows={2}
              autoFocus
            />
          </div>

          {error && <div className="modal-error">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Returning…' : 'Confirm return'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
