import './StatusBadge.css'

export function StatusBadge({ status }) {
  const isAvailable = status === 'available'
  return (
    <span className={`status-badge ${isAvailable ? 'status-badge--available' : 'status-badge--checked-out'}`}>
      {isAvailable ? 'Available' : 'Checked out'}
    </span>
  )
}
