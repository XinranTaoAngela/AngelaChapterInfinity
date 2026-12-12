import { useEffect, useId, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import world from '../data/world-map.json'
import { visitedCountries } from '../data/travel'
import { constrainCamera, INITIAL_CAMERA, MAP_HEIGHT, MAP_WIDTH, MAX_ZOOM, MIN_ZOOM, zoomCameraAt } from '../utils/mapCamera'
import type { MapCamera, MapPoint } from '../utils/mapCamera'

const visitedIds = new Set(visitedCountries.map(country => country.id))
const regions = ['Asia', 'Europe', 'Africa', 'North America', 'Oceania']
const midpoint = (a: MapPoint, b: MapPoint) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
const distance = (a: MapPoint, b: MapPoint) => Math.hypot(a.x - b.x, a.y - b.y)
type Gesture = { camera: MapCamera; points: MapPoint[]; moved: boolean; country: string | null }

export function TravelMap() {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [camera, setCamera] = useState<MapCamera>(INITIAL_CAMERA)
  const cameraRef = useRef(camera)
  const svg = useRef<SVGSVGElement>(null)
  const pointers = useRef(new Map<number, MapPoint>())
  const gesture = useRef<Gesture | null>(null)
  const pattern = `visited-${useId().replace(/:/g, '')}`
  const current = visitedCountries.find(country => country.id === (hovered || selected))
  const px = current ? (current.lng + 180) * 2.5 + 50 : 0
  const py = current ? (85 - current.lat) * 2.8 + 30 : 0

  function updateCamera(next: MapCamera) { cameraRef.current = constrainCamera(next); setCamera(cameraRef.current) }
  function pointAt(clientX: number, clientY: number): MapPoint {
    const box = svg.current!.getBoundingClientRect()
    return { x: (clientX - box.left) / box.width * MAP_WIDTH, y: (clientY - box.top) / box.height * MAP_HEIGHT }
  }
  function zoomBy(factor: number) { updateCamera(zoomCameraAt(cameraRef.current, cameraRef.current.zoom * factor, { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 })) }
  function choose(id: string) { setSelected(previous => previous === id ? null : id); setHovered(null) }

  useEffect(() => {
    const element = svg.current
    if (!element) return
    function onWheel(event: WheelEvent) {
      event.preventDefault()
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 470 : 1)
      const factor = Math.exp(-Math.max(-100, Math.min(100, delta)) * .003)
      updateCamera(zoomCameraAt(cameraRef.current, cameraRef.current.zoom * factor, pointAt(event.clientX, event.clientY)))
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => element.removeEventListener('wheel', onWheel)
  }, [])

  function pointerDown(event: ReactPointerEvent<SVGSVGElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const country = (event.target as Element).closest('[data-country-id]')?.getAttribute('data-country-id') || null
    pointers.current.set(event.pointerId, pointAt(event.clientX, event.clientY))
    const points = [...pointers.current.values()]
    gesture.current = { camera: cameraRef.current, points, moved: points.length > 1, country }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function pointerMove(event: ReactPointerEvent<SVGSVGElement>) {
    if (!pointers.current.has(event.pointerId) || !gesture.current) return
    pointers.current.set(event.pointerId, pointAt(event.clientX, event.clientY))
    const points = [...pointers.current.values()]
    const start = gesture.current
    if (points.length >= 2 && start.points.length >= 2) {
      const origin = midpoint(start.points[0], start.points[1])
      const center = midpoint(points[0], points[1])
      const ratio = distance(points[0], points[1]) / Math.max(1, distance(start.points[0], start.points[1]))
      const zoomed = zoomCameraAt(start.camera, start.camera.zoom * ratio, origin)
      updateCamera({ ...zoomed, x: zoomed.x + center.x - origin.x, y: zoomed.y + center.y - origin.y })
      start.moved = true; setHovered(null)
    } else {
      const dx = points[0].x - start.points[0].x, dy = points[0].y - start.points[0].y
      if (Math.hypot(dx, dy) > 4) start.moved = true
      if (start.moved) { updateCamera({ ...start.camera, x: start.camera.x + dx, y: start.camera.y + dy }); setHovered(null) }
    }
  }
  function pointerUp(event: ReactPointerEvent<SVGSVGElement>, cancelled = false) {
    const start = gesture.current
    if (!pointers.current.has(event.pointerId)) return
    pointers.current.delete(event.pointerId)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    if (!cancelled && start && !start.moved && start.country) choose(start.country)
    const points = [...pointers.current.values()]
    gesture.current = points.length ? { camera: cameraRef.current, points, moved: true, country: null } : null
  }

  return <section className="travel-map" aria-labelledby="travel-map-title">
    <div className="travel-map-heading"><div><h2 id="travel-map-title">places I've been.</h2><p>{visitedCountries.length} countries, so far.</p></div><span className="map-key"><i/> been here</span></div>
    <div className="map-toolbar"><p id="map-help">scroll or pinch to zoom. drag to explore.</p><div className="map-zoom-controls" aria-label="Map zoom"><button onClick={() => zoomBy(1.5)} disabled={camera.zoom >= MAX_ZOOM - .01} aria-label="Zoom in">+</button><output aria-label="Current zoom">{camera.zoom.toFixed(1)}x</output><button onClick={() => zoomBy(1 / 1.5)} disabled={camera.zoom <= MIN_ZOOM + .01} aria-label="Zoom out">-</button><button className="map-reset" onClick={() => { updateCamera(INITIAL_CAMERA); setHovered(null) }}>whole world</button></div></div>
    <div className="world-sketch-wrap">
      <svg ref={svg} className="world-sketch zoomable-map" viewBox="0 0 1000 470" aria-label={`World map highlighting ${visitedCountries.length} countries Angela has visited`} aria-describedby="map-help" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={event => pointerUp(event)} onPointerCancel={event => pointerUp(event, true)}>
        <defs><pattern id={pattern} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><path d="M0 0L0 8M5 1L5 7" stroke="currentColor" strokeWidth=".6" opacity=".4"/></pattern></defs>
        <g transform={`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`}>
          <path className="equator" d="M48 268Q500 270 952 267" aria-hidden="true"/>
          {world.map(country => {
            const visited = visitedIds.has(country.id)
            const active = current?.id === country.id
            return <path key={country.id} d={country.d} className={`country-outline ${visited ? 'visited-country' : ''} ${active ? 'selected-country' : ''}`} style={visited ? { fill: `url(#${pattern})` } : undefined} data-country-id={visited ? country.id : undefined} role={visited ? 'button' : undefined} tabIndex={visited ? 0 : undefined} aria-hidden={!visited || undefined} aria-label={visited ? `${visitedCountries.find(item => item.id === country.id)?.name}, visited` : undefined} aria-pressed={visited ? selected === country.id : undefined} onPointerEnter={() => { if (visited && !gesture.current) setHovered(country.id) }} onPointerLeave={() => setHovered(null)} onFocus={() => { if (visited) setHovered(country.id) }} onBlur={() => setHovered(null)} onClick={event => { if (visited && event.detail === 0) choose(country.id) }} onKeyDown={event => { if (visited && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); choose(country.id) } }}><title>{country.name}{visited ? ' — been here' : ''}</title></path>
          })}
          {current && <g className="country-marker" transform={`translate(${px} ${py}) scale(${1 / camera.zoom})`} aria-hidden="true"><circle r="9"/><path d="M-4-4L4 4M4-4L-4 4"/><path className="marker-lead" d="M0-10Q8-32 29-36"/><text x="35" y="-34">{current.name}</text></g>}
          <g className="ocean-doodle" aria-hidden="true"><path d="M303 350q8-7 16 0t16 0t16 0M313 360q8-7 16 0t16 0M704 386q8-7 16 0t16 0t16 0M715 396q8-7 16 0t16 0"/></g>
        </g>
      </svg>
      <p className="map-selection" aria-live="polite">{current ? `${current.name}. I've been here!` : 'pick a country on the map or below.'}</p>
    </div>
    <div className="visited-list">{regions.map(region => <div key={region}><h3>{region}</h3><div>{visitedCountries.filter(country => country.region === region).map(country => <button key={country.id} aria-pressed={selected === country.id} onClick={() => choose(country.id)} onPointerEnter={() => setHovered(country.id)} onPointerLeave={() => setHovered(null)}>{country.name}</button>)}</div></div>)}</div>
    <p className="map-attribution">Map outlines: <a href="https://github.com/topojson/world-atlas" target="_blank" rel="noreferrer">World Atlas / Natural Earth</a>. A little sketch of a very big world.</p>
  </section>
}
