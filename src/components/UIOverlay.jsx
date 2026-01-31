import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { Link, useLocation } from 'react-router-dom'

export function UIOverlay({ children }) {
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      )
    }
  }, [])

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <header
        ref={headerRef}
        className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-xl border-b border-gray-200/50"
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌿</span>
          <span className="font-display font-bold text-xl text-gray-800">
            Urban Green Corridor
          </span>
        </Link>
        <nav className="flex gap-1">
          <Link
            to="/"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              location.pathname === '/'
                ? 'bg-forest-100 text-forest-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            City Explorer
          </Link>
          <Link
            to="/planner"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              location.pathname === '/planner'
                ? 'bg-forest-100 text-forest-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Future Planner
          </Link>
        </nav>
      </header>
      <main className="flex-1 relative">{children}</main>
    </div>
  )
}
