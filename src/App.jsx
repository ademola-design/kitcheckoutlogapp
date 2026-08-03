import { useEffect, useState } from 'react'
import { fetchItems, createItem } from './lib/items'
import { AddItemForm } from './components/AddItemForm'
import { ItemList } from './components/ItemList'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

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

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Kit Checkout Log</h1>
        <p>Track shared equipment as staff borrow and return it.</p>
      </header>

      <AddItemForm onAdd={handleAdd} />

      {loading && <div className="placeholder-card">Loading items…</div>}
      {error && <div className="placeholder-card">Error: {error}</div>}
      {!loading && !error && <ItemList items={items} />}
    </div>
  )
}

export default App
