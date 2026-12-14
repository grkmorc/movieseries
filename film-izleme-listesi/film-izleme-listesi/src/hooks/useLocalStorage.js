import { useEffect, useState } from 'react'

// useState gibi çalışır ama değeri tarayıcının LocalStorage'ına da kaydeder.
// Sayfa yenilense bile liste kaybolmaz.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Depolama doluysa ya da kapalıysa sessizce geç
    }
  }, [key, value])

  return [value, setValue]
}
