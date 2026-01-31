import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { MapScene } from '../components/MapScene'
import { RouteSearch } from '../components/RouteSearch'
import { RouteOptions } from '../components/RouteOptions'
import { CorridorLayer } from '../components/CorridorLayer'
import { BeforeAfterToggle } from '../components/BeforeAfterToggle'
import { SuggestionPanel } from '../components/SuggestionPanel'
import { RatingSystem } from '../components/RatingSystem'
import { useStore } from '../store/useStore'

export function CityDashboard() {
  const mapContainerRef = useRef(null)
  const sidebarRef = useRef(null)
  const hasSearched = useStore((s) => !!s.shortestRoute && !!s.greenestRoute)

  useEffect(() => {
    if (sidebarRef.current) {
      gsap.fromTo(
        sidebarRef.current.children,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, stagger: 0.08, duration: 0.5, delay: 0.2, ease: 'power2.out' }
      )
    }
  }, [])

  return (
    <div className="h-[calc(100vh-65px)] flex">
      {/* Map - hero background */}
      <div ref={mapContainerRef} className="flex-1 relative">
        <MapScene />
      </div>

      {/* Floating UI sidebar */}
      <aside
        ref={sidebarRef}
        className="w-[360px] flex-shrink-0 p-5 overflow-y-auto flex flex-col gap-5 bg-gradient-to-b from-white/90 to-transparent"
      >
        <RouteSearch onSearch={() => {}} />

        {hasSearched && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Route options
            </h4>
            <RouteOptions />
          </div>
        )}

        <BeforeAfterToggle />

        <CorridorLayer />

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Rate a corridor
          </h4>
          <div className="p-3 rounded-xl bg-white/80 border border-gray-100">
            <p className="text-sm text-gray-600 mb-2">Lodhi Road Green Corridor</p>
            <RatingSystem corridorId="cor-1" />
          </div>
        </div>

        <SuggestionPanel />
      </aside>
    </div>
  )
}
