import { useId, useState } from 'react'
import world from '../data/world-map.json'
import { visitedCountries } from '../data/travel'

const visitedIds = new Set(visitedCountries.map(country => country.id))
const regions = ['Asia', 'Europe', 'Africa', 'North America', 'Oceania']

export function TravelMap() {
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const pattern = `visited-${useId().replace(/:/g, '')}`
  const current = visitedCountries.find(country => country.id === (hovered || selected))
  const px = current ? (current.lng + 180) * 2.5 + 50 : 0
  const py = current ? (85 - current.lat) * 2.8 + 30 : 0

  return <section className="travel-map" aria-labelledby="travel-map-title">
    <div className="travel-map-heading"><div><h2 id="travel-map-title">places I've been.</h2><p>{visitedCountries.length} countries, so far.</p></div><span className="map-key"><i/> been here</span></div>
    <div className="world-sketch-wrap">
      <svg className="world-sketch" viewBox="0 0 1000 470" aria-label={`World map highlighting ${visitedCountries.length} countries Angela has visited`}>
        <defs><pattern id={pattern} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><path d="M0 0L0 8M5 1L5 7" stroke="currentColor" strokeWidth=".6" opacity=".4"/></pattern></defs>
        <path className="equator" d="M48 268Q500 270 952 267"/>
        {world.map(country => {
          const visited = visitedIds.has(country.id)
          const active = current?.id === country.id
          return <path key={country.id} d={country.d} className={`country-outline ${visited ? 'visited-country' : ''} ${active ? 'selected-country' : ''}`} fill={visited ? `url(#${pattern})` : undefined} role={visited ? 'button' : undefined} tabIndex={visited ? 0 : undefined} aria-label={visited ? `${visitedCountries.find(item => item.id === country.id)?.name}, visited` : undefined} aria-pressed={visited ? selected === country.id : undefined} onPointerEnter={() => { if (visited) setHovered(country.id) }} onPointerLeave={() => setHovered(null)} onClick={() => { if (visited) setSelected(selected === country.id ? null : country.id) }} onKeyDown={event => { if (visited && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); setSelected(selected === country.id ? null : country.id) } }}><title>{country.name}{visited ? ' — been here' : ''}</title></path>
        })}
        {current && <g className="country-marker" transform={`translate(${px} ${py})`} aria-hidden="true"><circle r="9"/><path d="M-4-4L4 4M4-4L-4 4"/><path className="marker-lead" d="M0-10Q8-32 29-36"/><text x="35" y="-34">{current.name}</text></g>}
        <g className="ocean-doodle" aria-hidden="true"><path d="M303 350q8-7 16 0t16 0t16 0M313 360q8-7 16 0t16 0M704 386q8-7 16 0t16 0t16 0M715 396q8-7 16 0t16 0"/></g>
      </svg>
      <p className="map-selection" aria-live="polite">{current ? `${current.name}. I've been here!` : 'pick a country on the map or below.'}</p>
    </div>
    <div className="visited-list">{regions.map(region => <div key={region}><h3>{region}</h3><div>{visitedCountries.filter(country => country.region === region).map(country => <button key={country.id} aria-pressed={selected === country.id} onClick={() => setSelected(selected === country.id ? null : country.id)} onPointerEnter={() => setHovered(country.id)} onPointerLeave={() => setHovered(null)}>{country.name}</button>)}</div></div>)}</div>
    <p className="map-attribution">Map outlines: <a href="https://github.com/topojson/world-atlas" target="_blank" rel="noreferrer">World Atlas / Natural Earth</a>. A little sketch of a very big world.</p>
  </section>
}
