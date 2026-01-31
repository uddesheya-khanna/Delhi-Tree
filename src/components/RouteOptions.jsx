import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { useStore } from '../store/useStore'

export function RouteOptions() {
  const containerRef = useRef(null)
  const shortestRoute = useStore((s) => s.shortestRoute)
  const greenestRoute = useStore((s) => s.greenestRoute)
  const selectedRoute = useStore((s) => s.selectedRoute)
  const setSelectedRoute = useStore((s) => s.setSelectedRoute)

  useEffect(() => {
    if (!containerRef.current || !shortestRoute || !greenestRoute) return
    gsap.fromTo(
      containerRef.current.children,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: 'power2.out' }
    )
  }, [shortestRoute, greenestRoute])

  if (!shortestRoute || !greenestRoute) return null

  const routes = [
    { ...shortestRoute, label: 'Shortest', icon: '⚡', color: 'blue' },
    { ...greenestRoute, label: 'Greenest', icon: '🌳', color: 'green' },
  ]

  return (
    <div ref={containerRef} className="space-y-2">
      {routes.map((r) => {
        const isSelected = selectedRoute?.type === r.type
        return (
          <button
            key={r.type}
            onClick={() => setSelectedRoute(r)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
              isSelected
                ? r.color === 'green'
                  ? 'border-forest-500 bg-forest-50 shadow-glow'
                  : 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white/80 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl">{r.icon}</span>
              <div className="flex-1 ml-3">
                <div className="font-semibold text-gray-800">{r.label} route</div>
                <div className="text-sm text-gray-500 mt-0.5">
                  {r.distance} · {r.duration}
                </div>
              </div>
              {r.type === 'greenest' && (
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-medium text-forest-600">
                    Green score {(r.greenScore * 100).toFixed(0)}%
                  </span>
                  <span className="text-xs text-forest-500">
                    −{r.heatReduction}°C heat
                  </span>
                </div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
