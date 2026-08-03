import { StatusBadge } from './StatusBadge'
import './ItemList.css'

export function ItemList({ items, onCheckoutClick, onReturnClick }) {
  if (items.length === 0) {
    return <div className="empty-state">No items registered yet. Add your first piece of kit above.</div>
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <div className="item-card" key={item.id}>
          <div className="item-card__header">
            <h3>{item.item_name}</h3>
            <StatusBadge status={item.status} />
          </div>
          {item.category && <div className="item-card__category">{item.category}</div>}
          {item.condition_notes && <p className="item-card__notes">{item.condition_notes}</p>}
          {item.status === 'checked_out' && (
            <div className="item-card__checkout-info">
              <div>
                <span className="label">Borrower</span>
                <span>{item.borrower_name}</span>
              </div>
              <div>
                <span className="label">Due back</span>
                <span>{item.return_date}</span>
              </div>
            </div>
          )}
          {item.status === 'checked_out' && (
            <button className="item-card__action item-card__action--return" onClick={() => onReturnClick(item)}>
              Return
            </button>
          )}
          {item.status === 'available' && (
            <button className="item-card__action" onClick={() => onCheckoutClick(item)}>
              Check out
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
