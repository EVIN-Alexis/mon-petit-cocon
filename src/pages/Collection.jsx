import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import ItemForm from '../components/ItemForm.jsx'
import Modal from '../components/Modal.jsx'
import Stars from '../components/Stars.jsx'
import { useToast } from '../components/Toast.jsx'
import { img, src } from '../lib/assets.js'

// Les trois collections partagent la même page : seuls les textes et décorations changent.
const config = {
  the: {
    title: 'Ma collection de thés ♡', sub: 'Des thés pour voyager, rêver et se détendre...',
    add: 'Ajouter un thé', empty: 'Aucun thé pour l’instant. On met l’eau à chauffer ?',
    icon: 'ico-the', left: 'deco-pot', right: 'chat-the',
  },
  lecture: {
    title: 'Ma bibliothèque ♡', sub: 'Des livres qui font voyager...',
    add: 'Ajouter un livre', empty: 'Les étagères sont vides. Quel sera le premier livre ?',
    icon: 'ico-lecture', left: 'deco-livres', right: 'chat-lecture',
  },
  cinema: {
    title: 'Mon petit cinéma ♡', sub: 'Des histoires à regarder sous un plaid...',
    add: 'Ajouter un film ou une série', empty: 'Rien à l’affiche pour le moment.',
    icon: 'ico-cinema', left: 'deco-pot', right: 'chat-the',
  },
}

const formatDate = (iso) => iso.split('-').reverse().join('/')
const typeLabel = { film: 'Film', serie: 'Série' }

export default function Collection({ kind, store }) {
  const c = config[kind]
  const [modal, setModal] = useState(null) // { mode: 'form' | 'view' | 'delete', item }
  const [filter, setFilter] = useState('all')
  const [toast, notify] = useToast()
  const items = store.data[kind].filter((x) => filter === 'all' || x.type === filter)
  const close = () => setModal(null)

  function save(item) {
    if (!store.save(kind, item)) return false
    notify(item.id ? 'Modification enregistrée ♡' : 'Ajout enregistré ♡')
    close()
    return true
  }

  const cover = (item) =>
    item.photo ? <img src={src(item.photo)} alt="" /> : <img className="no-photo" src={img[c.icon]} alt="" />

  return (
    <div className={`page ${kind}`}>
      <div className="page-head">
        <img src={img[c.icon]} alt="" />
        <div>
          <h1>{c.title}</h1>
          <p>{c.sub}</p>
        </div>
        <button className="button" onClick={() => setModal({ mode: 'form' })}>＋ {c.add}</button>
      </div>

      {kind === 'cinema' && (
        <div className="filters">
          {[['all', 'Tous'], ['film', 'Films'], ['serie', 'Séries']].map(([value, label]) => (
            <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
          ))}
        </div>
      )}

      {items.length === 0 && <p className="empty">{c.empty}</p>}

      <ul className="grid">
        {items.map((item) => (
          <li key={item.id} className="card">
            <button className="card-body" onClick={() => setModal({ mode: 'view', item })}>
              <span className="cover">{cover(item)}</span>
              {item.type && <span className="tag">{typeLabel[item.type]}</span>}
              <strong>{item.title}</strong>
              <Stars value={item.rating} />
              <span className="desc">{item.description}</span>
              <span className="date"><Icon name="date" /> {formatDate(item.date)}</span>
            </button>
            <div className="actions">
              <button aria-label={`Modifier ${item.title}`} onClick={() => setModal({ mode: 'form', item })}><Icon name="edit" /></button>
              <button className="danger" aria-label={`Supprimer ${item.title}`} onClick={() => setModal({ mode: 'delete', item })}><Icon name="trash" /></button>
            </div>
          </li>
        ))}
      </ul>

      <div className="decor" aria-hidden="true">
        <img src={img[c.left]} alt="" />
        <img src={img[c.right]} alt="" />
      </div>

      {modal?.mode === 'form' && (
        <Modal title={modal.item ? 'Modifier la fiche' : c.add} onClose={close}>
          <ItemForm item={modal.item} withType={kind === 'cinema'} onSave={save} />
        </Modal>
      )}
      {modal?.mode === 'view' && (
        <Modal title={modal.item.title} onClose={close}>
          <div className="detail">
            <span className={`cover ${kind}`}>{cover(modal.item)}</span>
            {modal.item.type && <span className="tag">{typeLabel[modal.item.type]}</span>}
            <Stars value={modal.item.rating} />
            <p>{modal.item.description}</p>
            <span className="date"><Icon name="date" /> {formatDate(modal.item.date)}</span>
          </div>
        </Modal>
      )}
      {modal?.mode === 'delete' && (
        <Modal title="Supprimer ?" onClose={close}>
          <p>« {modal.item.title} » sera supprimé définitivement.</p>
          <div className="row">
            <button className="button soft" onClick={close}>Annuler</button>
            <button
              className="button"
              onClick={() => {
                notify(store.remove(kind, modal.item.id) ? 'Fiche supprimée' : 'La suppression a échoué')
                close()
              }}
            >
              Supprimer
            </button>
          </div>
        </Modal>
      )}
      {toast}
    </div>
  )
}
