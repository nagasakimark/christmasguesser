import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'

const emojiIcon = (emoji) =>
  L.divIcon({
    className: 'pin',
    html: `<span>${emoji}</span>`,
    iconSize: [40, 40],
    iconAnchor: [20, 36],
  })

const GUESS_ICON = emojiIcon('📍')
const ANSWER_ICON = emojiIcon('🎁')

// A world map you can click to drop a pin.
//  - guess:   [lat, lng] or null  (the player's pin)
//  - correct: [lat, lng] or null  (when given, the answer pin and a line are shown)
//  - onPick:  called with [lat, lng] when the map is clicked (leave out for a read-only map)
export default function GuessMap({ guess, correct, onPick }) {
  const elRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)
  const pickRef = useRef(onPick)
  const lockedRef = useRef(false)
  pickRef.current = onPick
  lockedRef.current = Boolean(guess) || Boolean(correct)

  useEffect(() => {
    const map = L.map(elRef.current, {
      center: [20, 10],
      zoom: 0,
      minZoom: 0,
      maxZoom: 12,
      zoomSnap: 0.25,
      // stop at the poles, but let the world repeat sideways so nothing is ever cut off
      maxBounds: [[-85, -540], [85, 540]],
      maxBoundsViscosity: 1,
      attributionControl: false,
    })
    L.tileLayer(TILES, { maxZoom: 12 }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    map.on('click', (e) => {
      const p = e.latlng.wrap()
      pickRef.current?.([p.lat, p.lng])
    })

    // Keep the map correct when its box changes size (the mini map grows on hover)
    const ro = new ResizeObserver(() => {
      map.invalidateSize()
      if (!lockedRef.current) {
        // fit the whole height of the world into the box
        const h = elRef.current.clientHeight
        map.setView([20, 10], Math.max(0, Math.log2(h / 256)), { animate: false })
      }
    })
    ro.observe(elRef.current)

    mapRef.current = map
    return () => {
      ro.disconnect()
      map.remove()
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layer = layerRef.current
    layer.clearLayers()
    if (guess) L.marker(guess, { icon: GUESS_ICON, interactive: false }).addTo(layer)
    if (correct) {
      L.marker(correct, { icon: ANSWER_ICON, interactive: false }).addTo(layer)
      if (guess) {
        L.polyline([guess, correct], { color: '#c0392b', weight: 3, dashArray: '8 8' }).addTo(layer)
        map.invalidateSize()
        map.fitBounds(L.latLngBounds([guess, correct]), { paddingTopLeft: [90, 90], paddingBottomRight: [90, 200], maxZoom: 7, animate: false })
      } else {
        map.setView(correct, 4, { animate: false })
      }
    }
  }, [guess, correct])

  return <div ref={elRef} className="map" />
}
