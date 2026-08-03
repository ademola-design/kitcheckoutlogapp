import { useState } from 'react'
import './Modal.css'

function today() {
  return new Date().toISOString().slice(0, 10)
}

export function CheckoutModal({ item, onClose, onSubmit }) {
  const [borrowerName, setBorrowerName] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [checkoutCondition, setCheckoutCondition] = useState(item.condition_notes || '')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!borrowerName.trim() || !returnDate) return

    setSubmitting(true)
    setError(null)
    try {
      await onSubmit(item.id, {
        borrower_name: borrowerName.trim(),
        return_date: returnDate,
        checkout_condition: checkoutCondition.trim(),
      })
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>Check out {item.item_name}</h2>
        <p className="modal-card__subtitle">Who's borrowing it, and when will it come back?</p>

        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="borrower-name">Borrower name</label>
            <input
              id="borrower-name"
              type="text"
              value={borrowerName}
              onChange={(e) => setBorrowerName(e.target.value)}
              autoFocus
              required
            />
          </div>

          <div className="modal-field">
            <label htmlFor="return-date">Expected return date</label>
            <input
              id="return-date"
              type="date"
              value={returnDate}
              min={today()}
              onChange={(e) => setReturnDate(e.target.value)}
              required
            />
          </div>

          <div className="modal-field">
            <label htmlFor="checkout-condition">Condition at checkout</label>
            <textarea
              id="checkout-condition"
              value={checkoutCondition}
              onChange={(e) => setCheckoutCondition(e.target.value)}
              rows={2}
            />
          </div>

          {error && <div className="modal-error">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={submitting || !borrowerName.trim() || !returnDate}
            >
              {submitting ? 'Checking out…' : 'Check out'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
