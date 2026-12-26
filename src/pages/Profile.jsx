import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import Modal from '../components/Modal.jsx'
import PhotoField from '../components/PhotoField.jsx'
import { useToast } from '../components/Toast.jsx'
import { img, src } from '../lib/assets.js'

export default function Profile({ store }) {
  const { profile } = store.data
  const [form, setForm] = useState(null) // non nul quand la fenêtre est ouverte
  const [error, setError] = useState('')
  const [toast, notify] = useToast()
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }))
  const close = () => { setForm(null); setError('') }

  const stats = [
    ['ico-the', store.data.the.length, 'Thés'],
    ['ico-cinema', store.data.cinema.length, 'Films & Séries'],
    ['ico-lecture', store.data.lecture.length, 'Livres'],
  ]

  function submit(event) {
    event.preventDefault()
    if (!form.pseudo.trim()) return setError('Choisis un pseudo.')
    if (!store.saveProfile({ ...form, pseudo: form.pseudo.trim() }))
      return setError('Plus assez de place dans le navigateur.')
    notify('Profil mis à jour ♡')
    close()
  }

  return (
    <div className="page profile">
      <section className="profile-top">
        <img className="portrait" src={src(profile.photo) || img.logo} alt="Photo de profil" />
        <div>
          <h1>{profile.pseudo} ♡</h1>
          <p className="tagline">{profile.tagline}</p>
          <ul className="stats">
            {stats.map(([icon, count, label]) => (
              <li key={label}>
                <img src={img[icon]} alt="" />
                <span><strong>{count}</strong>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <button className="button soft edit-profile" onClick={() => setForm(profile)}>
          Modifier mon profil <Icon name="edit" />
        </button>
      </section>

      <section className="about">
        <h2>Ma description</h2>
        <p>{profile.description} ♡</p>
      </section>
      <img className="profile-cat" src={img['chat-profil']} alt="" />

      {form && (
        <Modal title="Modifier mon profil" onClose={close}>
          <form onSubmit={submit} noValidate>
            <PhotoField value={form.photo} onChange={set('photo')} onError={setError} />
            <label>Pseudo *<input maxLength="40" value={form.pseudo} onChange={(e) => set('pseudo')(e.target.value)} /></label>
            <label>Phrase sous le pseudo<input maxLength="140" value={form.tagline} onChange={(e) => set('tagline')(e.target.value)} /></label>
            <label>Ma description<textarea rows="4" maxLength="1000" value={form.description} onChange={(e) => set('description')(e.target.value)} /></label>
            {error && <p className="error" role="alert">{error}</p>}
            <button className="button">Enregistrer ♡</button>
          </form>
        </Modal>
      )}
      {toast}
    </div>
  )
}
