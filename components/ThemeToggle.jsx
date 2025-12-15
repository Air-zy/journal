'use client'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light')
  useEffect(() => {
    const t = localStorage.getItem('airzy_theme') || 'light'
    setTheme(t)
    document.documentElement.classList.toggle('dark', t === 'dark')
  }, [])
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('airzy_theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
  }
  return (
    <button onClick={toggle} className="px-3 py-1 rounded bg-gray-100 dark:bg-gray-800">
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
