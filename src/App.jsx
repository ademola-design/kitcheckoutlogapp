import { useEffect, useState } from 'react'
import { fetchItems, createItem, checkoutItem } from './lib/items'
import { AddItemForm } from './components/AddItemForm'
import { ItemList } from './components/ItemList'
import { CheckoutModal } from './components/CheckoutModal'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [checkoutTarget, setCheckoutTarget] = useState(null)

  useEffect(() => {
    loadItems()
  }, [])

  async function loadItems() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchItems()
      setItems(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleAdd(newItem) {
    const created = await createItem(newItem)
    setItems((prev) => [created, ...prev])
  }

  async function handleCheckout(id, details) {
    const updated = await checkoutItem(id, details)
    setItems((prev) => prev.map((item) => (item.id === id ? updated : item)))
    setCheckoutTarget(null)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Kit Checkout Log</h1>
        <p>Track shared equipment as staff borrow and return it.</p>
      </header>

      <AddItemForm onAdd={handleAdd} />

      {loading && <div className="placeholder-card">Loading items…</div>}
      {error && <div className="placeholder-card">Error: {error}</div>}
      {!loading && !error && <ItemList items={items} onCheckoutClick={setCheckoutTarget} />}

      {checkoutTarget && (
        <CheckoutModal
          item={checkoutTarget}
          onClose={() => setCheckoutTarget(null)}
          onSubmit={handleCheckout}
        />
      )}
    </div>
  )
}

export default App
