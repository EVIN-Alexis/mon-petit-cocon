import { useEffect, useRef } from 'react'

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} className="modal" onClose={onClose} aria-label={title}>
      <button type="button" className="close" onClick={onClose} aria-label="Fermer">×</button>
      <h2>{title}</h2>
      {children}
    </dialog>
  )
}
