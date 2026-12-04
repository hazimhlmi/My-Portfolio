import { createContext, useCallback, useContext, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'

const ToastContext = createContext(() => {})

// Small feedback messages ("Email copied!") — visibility of system status.
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const show = useCallback((message) => {
    clearTimeout(timer.current)
    setToast({ message, id: Date.now() })
    timer.current = setTimeout(() => setToast(null), 2400)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div key={toast.id} className="toast">
            <Icon name="check" />
            {toast.message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)

export async function copyToClipboard(text, toast, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text)
    toast(label)
  } catch {
    toast('Could not copy — please copy manually')
  }
}
