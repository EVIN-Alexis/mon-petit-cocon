import { useEffect, useState } from 'react'

// const [toast, notify] = useToast() ; placer {toast} dans la page.
export function useToast() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2500)
    return () => clearTimeout(timer)
  }, [message])

  const toast = <div className="toast" role="status">{message}</div>
  return [toast, setMessage]
}
