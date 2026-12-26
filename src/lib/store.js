// Stockage PROVISOIRE dans le navigateur (localStorage).
// À l'étape 3, seul ce fichier sera remplacé par des appels à Supabase.
import { useState } from 'react'
import { demo } from './demo.js'

const KEY = 'mon-petit-cocon'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || demo
  } catch {
    return demo
  }
}

export function useStore() {
  const [data, setData] = useState(load)

  // Renvoie false si le navigateur refuse l'enregistrement (espace plein, par exemple).
  function commit(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      return false
    }
    setData(next)
    return true
  }

  return {
    data,
    save(kind, item) {
      const list = data[kind]
      const next = item.id
        ? list.map((x) => (x.id === item.id ? item : x))
        : [{ ...item, id: crypto.randomUUID() }, ...list]
      return commit({ ...data, [kind]: next })
    },
    remove(kind, id) {
      return commit({ ...data, [kind]: data[kind].filter((x) => x.id !== id) })
    },
    saveProfile(profile) {
      return commit({ ...data, profile })
    },
  }
}

// Vérifie puis réduit une photo importée avant de l'enregistrer.
export async function readPhoto(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
    throw new Error('Choisis une image JPG, PNG ou WebP.')
  if (file.size > 5 * 1024 * 1024) throw new Error('Cette image dépasse 5 Mo.')
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('Cette image est illisible.')
  })
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/webp', 0.82)
}
