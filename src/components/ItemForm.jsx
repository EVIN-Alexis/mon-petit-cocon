import { useState } from 'react'
import PhotoField from './PhotoField.jsx'
import Stars from './Stars.jsx'

function today() {
  const d = new Date()
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export default function ItemForm({ item, withType, onSave }) {
  const [form, setForm] = useState({
    title: '', description: '', rating: 0, date: today(), photo: null,
    ...(withType && { type: 'film' }),
    ...item,
  })
  const [error, setError] = useState('')
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim()) return setError('Donne-lui un titre.')
    if (!form.date) return setError('Choisis une date.')
    if (!form.rating) return setError('Choisis une note.')
    if (!onSave({ ...form, title: form.title.trim() }))
      setError('Plus assez de place dans le navigateur. Essaie sans photo.')
  }

  return (
    <form onSubmit={submit} noValidate>
      <label>
        Titre *
        <input value={form.title} maxLength="120" onChange={(e) => set('title')(e.target.value)} />
      </label>
      {withType && (
        <label>
          Type
          <select value={form.type} onChange={(e) => set('type')(e.target.value)}>
            <option value="film">Film</option>
            <option value="serie">Série</option>
          </select>
        </label>
      )}
      <PhotoField value={form.photo} onChange={set('photo')} onError={setError} />
      <label>
        Description
        <textarea rows="3" maxLength="1000" value={form.description} onChange={(e) => set('description')(e.target.value)} />
      </label>
      <div className="field">
        Note *
        <Stars value={form.rating} onChange={set('rating')} />
      </div>
      <label>
        Date *
        <input type="date" value={form.date} onChange={(e) => set('date')(e.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="button">Enregistrer ♡</button>
    </form>
  )
}
