import { readPhoto } from '../lib/store.js'
import { src } from '../lib/assets.js'

export default function PhotoField({ value, onChange, onError }) {
  async function pick(event) {
    const file = event.target.files[0]
    if (!file) return
    try {
      onChange(await readPhoto(file))
      onError('')
    } catch (error) {
      event.target.value = ''
      onError(error.message)
    }
  }

  return (
    <label>
      Photo
      {value && <img className="preview" src={src(value)} alt="Aperçu" />}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} />
    </label>
  )
}
