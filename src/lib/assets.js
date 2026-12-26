// Toutes les images de src/assets, accessibles par leur nom (sans extension).
// Pour remplacer une image provisoire : déposer un fichier du même nom dans src/assets.
const files = import.meta.glob('../assets/*.{webp,png,jpg}', { eager: true, import: 'default' })

export const img = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)

// Une photo enregistrée est soit le nom d'une image d'exemple, soit une image importée.
export const src = (photo) => (photo && img[photo]) || photo || null
