import { useState } from 'react'
import './App.css'

const emptyForm = { name: '', phone: '', email: '', password: '' }

function App() {
  const [form, setForm] = useState(emptyForm)
  const [contacts, setContacts] = useState([])
  const [editingId, setEditingId] = useState(null)

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingId) {
      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === editingId ? { ...form, id: editingId } : contact,
        ),
      )
      setEditingId(null)
    } else {
      setContacts((prev) => [...prev, { ...form, id: crypto.randomUUID() }])
    }

    setForm(emptyForm)
  }

  function handleEdit(contact) {
    setForm(contact)
    setEditingId(contact.id)
  }

  function handleCancel() {
    setForm(emptyForm)
    setEditingId(null)
  }

  return (
    <main className="container">
      <h1>Contact List</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Phone Number
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} required />
        </label>

        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && (
          <button type="button" onClick={handleCancel}>Cancel</button>
        )}
      </form>

      <h2>Saved Contacts</h2>
      {contacts.length === 0 ? (
        <p>No contacts yet.</p>
      ) : (
        <ul>
          {contacts.map((contact) => (
            <li key={contact.id}>
              <strong>{contact.name}</strong> — {contact.phone} — {contact.email} —
              {' '}••••••••{' '}
              <button type="button" onClick={() => handleEdit(contact)}>
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
