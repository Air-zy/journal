import './globals.css'
import Link from 'next/link'
import ThemeToggle from '../components/ThemeToggle'

export const metadata = {
  title: 'Journal',
  description: 'simple journaling web app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="container flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold">Journal</Link>
            <div className="flex items-center gap-3">
              <Link href="/editor/new" className="px-3 py-1 rounded bg-blue-500 text-white">New Entry</Link>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="p-6 container">
          {children}
        </main>
      </body>
    </html>
  )
}
