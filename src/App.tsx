import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Sketch } from './components/Sketch'
import { TravelMap } from './components/TravelMap'
import { InteractivePortrait } from './components/InteractivePortrait'
import { MemoryAlbum } from './components/MemoryAlbum'
import { CONTACT, EDUCATION, EXPERIENCE, PROFILE, PUBLICATIONS, SKILLS } from './data/resume'
import { hobbies, regions, validPlaces } from './data/universe'
import type { Place } from './data/universe'
import { ANALYTICS_ENDPOINT } from './data/analytics'
import { createPageTracker } from './utils/analytics'

const trackPage = createPageTracker(ANALYTICS_ENDPOINT)

function readPlace(): Place {
  const hash = window.location.hash.replace('#/', '').replace('#', '')
  return validPlaces.includes(hash) ? hash as Place : 'home'
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const [place, setPlace] = useState<Place>(readPlace)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hobby, setHobby] = useState('travel')
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [transitioning, setTransitioning] = useState(false)
  const [focusRegion, setFocusRegion] = useState('work')
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const content = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isDetail = place !== 'home' && place !== 'mind'
  const region = regions.find(item => item.id === place)
  const origin = regions.find(item => item.id === focusRegion) || regions[0]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ffffff' : '#0b0b0b')
    try { localStorage.setItem('angela-theme', theme) } catch { /* The toggle still works without browser storage. */ }
  }, [theme])

  useEffect(() => {
    function onWheel(event: WheelEvent) {
      if (Math.abs(event.deltaY) < 22 || event.ctrlKey || menuOpen) return
      if (event.target instanceof Element && event.target.closest('.detail-scene, .explore-menu, button, a, input, textarea, select')) return
      if (place === 'home' && event.deltaY > 0) go('mind')
      else if (place === 'mind' && event.deltaY < 0) go('home')
      else if (place === 'mind' && event.deltaY > 0) go('work')
    }
    let touchStartY = 0
    function touchStart(event: TouchEvent) { touchStartY = event.touches[0]?.clientY ?? 0 }
    function touchEnd(event: TouchEvent) {
      if (event.target instanceof Element && event.target.closest('.detail-scene, button, a, input, textarea, select')) return
      const delta = touchStartY - (event.changedTouches[0]?.clientY ?? touchStartY)
      if (Math.abs(delta) < 45) return
      if (place === 'home' && delta > 0) go('mind')
      else if (place === 'mind' && delta < 0) go('home')
      else if (place === 'mind' && delta > 0) go('work')
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', touchStart, { passive: true })
    window.addEventListener('touchend', touchEnd, { passive: true })
    return () => { window.removeEventListener('wheel', onWheel); window.removeEventListener('touchstart', touchStart); window.removeEventListener('touchend', touchEnd) }
  }, [place, menuOpen])

  useEffect(() => {
    const onHash = () => {
      const next = readPlace()
      if (regions.some(item => item.id === next)) setFocusRegion(next)
      setPlace(next); setMenuOpen(false)
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreference = () => setReducedMotion(preference.matches)
    window.addEventListener('hashchange', onHash)
    preference.addEventListener('change', onPreference)
    return () => { window.removeEventListener('hashchange', onHash); preference.removeEventListener('change', onPreference); clearTimeout(timer.current) }
  }, [])

  useEffect(() => {
    document.title = place === 'home' ? 'hi, I’m Angela — 陶心然' : `${region?.title || (place === 'mind' ? 'inside my mind' : 'say hello')} — Angela Tao`
    content.current?.scrollTo({ top: 0 })
    const focusTimer = setTimeout(() => heading.current?.focus({ preventScroll: true }), reducedMotion ? 0 : 1100)
    return () => clearTimeout(focusTimer)
  }, [place, reducedMotion, region?.title])

  useEffect(() => { trackPage(place) }, [place])

  function go(next: Place) {
    if (next === place) { setMenuOpen(false); return }
    clearTimeout(timer.current)
    setTransitioning(true)
    if (regions.some(item => item.id === next)) setFocusRegion(next)
    setMenuOpen(false)
    window.location.hash = next === 'home' ? '/' : `/${next}`
    setPlace(next)
    timer.current = setTimeout(() => setTransitioning(false), reducedMotion ? 0 : 1500)
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
      else if (isDetail) go('mind')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  async function copyEmail() {
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setCopyError(false) }
    catch { setCopyError(true) }
  }

  return <div className={`universe view-${place === 'home' ? 'home' : isDetail ? 'detail' : 'mind'} ${reducedMotion ? 'still' : ''} ${transitioning ? 'travelling' : ''}`}>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); heading.current?.focus() }}>Skip to content</a>
    <header className="site-header">
      <button className="wordmark" onClick={() => go('home')} aria-label="Angela Tao — home"><img src={`${import.meta.env.BASE_URL}handwriting/angela-signature.svg`} alt="Angela"/><Sketch kind="star" /></button>
      <span className="header-note">nice to meet you.</span>
      <div className="header-actions"><button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}><svg viewBox="0 0 24 24" aria-hidden="true">{theme === 'dark' ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></> : <path d="M19 16A8 8 0 0 1 8 5a8 8 0 1 0 11 11Z"/>}</svg><span>{theme === 'dark' ? 'day' : 'night'}</span></button><button className="motion-button" onClick={() => setReducedMotion(!reducedMotion)} aria-pressed={reducedMotion}>{reducedMotion ? 'motion off' : 'motion on'}</button>{place !== 'home' && <button ref={menuButton} className={`menu-button ${menuOpen ? 'open' : ''}`} aria-expanded={menuOpen} aria-controls="explore-menu" onClick={() => setMenuOpen(!menuOpen)}>explore <span><i/><i/></span></button>}</div>
    </header>
    <nav id="explore-menu" className="explore-menu" hidden={!menuOpen} aria-label="Explore the universe">
      <button onClick={() => go('home')}>the beginning</button><button onClick={() => go('mind')}>inside my mind</button>{regions.map(item => <button key={item.id} onClick={() => go(item.id)}>{item.title}</button>)}<button onClick={() => go('contact')}>say hello</button>
    </nav>
    <main id="main-content">
      <section className="intro-scene scene" aria-label="Meet Angela" aria-hidden={place !== 'home'} inert={place !== 'home'}>
        <div className="intro-copy">
          <span className="eyebrow">你好!</span>
          <h1 ref={place === 'home' ? heading : undefined} tabIndex={-1}>hi, <br/>i'm <span>angela.</span></h1>
          <p className="intro-name">陶心然</p>
          <div className="head-invitation" id="head-invitation"><p>tap my head.<br/>say hi to my thoughts.</p><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M5 48Q63 66 105 12M105 12L86 18M105 12L104 33"/></svg></div>
        </div>
        <InteractivePortrait active={place === 'home'} reducedMotion={reducedMotion} onEnter={() => go('mind')}/>
        <div className="intro-aside"><p>and this is</p><span className="cat-name">崽崽</span><span className="cat-english">Jessica</span><svg viewBox="0 0 100 80" aria-hidden="true"><path d="M85 5Q90 57 16 60M16 60L30 45M16 60L37 68"/></svg><span className="cat-aside-note">my tiny sidekick.</span></div>
      </section>

      <section className="mind-scene scene" aria-label="Inside Angela’s mind" aria-hidden={place !== 'mind'} inert={place !== 'mind'} style={{ '--origin-x': `${origin.x}%`, '--origin-y': `${origin.y}%` } as CSSProperties}>
        <div className="map-heading"><span className="eyebrow">welcome to my 宇宙</span><h1 ref={place === 'mind' ? heading : undefined} tabIndex={-1}>a map of my mind.</h1><p>What I build. And little bits of me.</p></div>
        <div className="brain-map">
          <svg className="brain-lines" viewBox="0 0 1000 660" preserveAspectRatio="none" aria-hidden="true"><path className="brain-outline" d="M491 66C413 13 324 32 286 73C210 39 134 89 134 145C57 160 34 237 75 290C13 354 76 445 131 444C118 532 218 563 267 537C295 619 404 634 477 601C541 645 629 605 653 565C740 607 836 558 836 493C928 487 966 408 922 350C980 269 927 191 867 182C883 100 795 47 731 69C658 2 549 26 491 66Z"/><path d="M491 66Q460 143 501 182T488 318T500 445T477 601M134 145Q212 131 225 186M75 290Q140 270 176 311T264 331M131 444Q204 464 224 420M267 537Q304 482 360 501M731 69Q705 151 642 157M867 182Q785 174 777 235M922 350Q828 320 799 375M836 493Q744 456 700 494"/><path className="thought-path" d="M250 170Q360 189 490 300T790 370M180 380Q305 339 490 300M490 300Q563 217 690 157M490 300Q437 413 480 518"/></svg>
          {regions.map(item => <button key={item.id} className={`map-region region-${item.id}`} style={{ '--x': `${item.x}%`, '--y': `${item.y}%` } as CSSProperties} onClick={() => go(item.id)}><Sketch kind={item.icon}/><span className="region-title">{item.id === 'cat' ? '崽崽 / Jessica' : item.title}</span><span className="region-note">{item.note}</span></button>)}
          <span className="map-scribble">a few little joys<br/>along the way.</span>
        </div>
        <button className="map-back quiet-button" onClick={() => go('home')}>back to the girl</button>
      </section>

      <section ref={content} className="detail-scene scene" aria-hidden={!isDetail} inert={!isDetail}>
        {isDetail && <div className="detail-wrap" key={place}>
          <button className="back-button" onClick={() => go('mind')}><Sketch kind="home"/> back to my mind</button>
          <div className="detail-heading"><div><span className="eyebrow">a little corner of my universe</span><h1 ref={heading} tabIndex={-1}>{place === 'cat' ? '崽崽 / Jessica.' : region ? `${region.title}${place === 'wonder' ? '' : '.'}` : 'say hello.'}</h1><p>{region?.note || 'Good conversations start somewhere.'}</p></div><Sketch kind={region?.icon || 'mail'}/></div>
          {place === 'me' && <><p className="page-intro">Hi, I'm Angela. 陶心然.<br/>I build AI products, ask a lot of questions, and make room for things I love.</p><MemoryAlbum album="me" emptyLabel="the face behind this universe"/><div className="inline-links"><button onClick={() => go('life')}>the things I love</button><button onClick={() => go('work')}>the things I build</button></div></>}
          {place === 'cat' && <><p className="page-intro">This is 崽崽. Jessica in English.<br/>My cat, and a very good reason to take more photos.</p><MemoryAlbum album="cat" emptyLabel="reserved for 崽崽"/></>}
          {place === 'life' && <><div className="hobby-selector" aria-label="Choose a hobby">{hobbies.map(item => <button key={item.id} aria-pressed={hobby === item.id} onClick={() => setHobby(item.id)}><Sketch kind={item.icon}/><span>{item.label}</span></button>)}</div>{hobby === 'travel' ? <TravelMap/> : <><h2 className="album-title">{hobbies.find(item => item.id === hobby)?.label}</h2><MemoryAlbum key={hobby} album={hobby} emptyLabel={`a little space for ${hobbies.find(item => item.id === hobby)?.label.toLowerCase()}`}/></>}</>}
          {place === 'work' && <WorkRoom/>}
          {place === 'ideas' && <IdeaRoom/>}
          {place === 'wonder' && <WonderRoom/>}
          {place === 'contact' && <div className="contact-page"><p className="page-intro">An idea, a question,<br/>or just a hello?</p><a className="contact-email" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><div className="inline-links"><button onClick={() => void copyEmail()}>{copied ? 'copied!' : 'copy email'}</button><a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a></div><p className="small-note" role="status">{copyError ? 'Copy unavailable. You can select the email above.' : copied ? 'Ready when you are.' : CONTACT.location}</p><Sketch kind="mail" className="contact-doodle"/></div>}
          <footer className="page-footer">a work in progress. just like me.<Sketch kind="star"/></footer>
        </div>}
      </section>
    </main>
    <div className="universe-footer"><span>{place === 'home' ? 'a little hello from 陶心然' : place === 'mind' ? 'you are inside my mind' : `inside / ${region?.title || 'say hello'}`}</span><button onClick={() => go('contact')}>say hello<Sketch kind="mail"/></button></div>
  </div>
}

function WorkRoom() {
  const [tab, setTab] = useState('experience')
  return <div className="work-room"><p className="career-headline">{PROFILE.headline}</p><div className="text-tabs" aria-label="Professional background">{['experience', 'education', 'papers', 'skills'].map(item => <button key={item} aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</button>)}</div>
    {tab === 'experience' && <div className="timeline">{EXPERIENCE.map((entry, i) => <details key={entry.org + entry.role} open={i === 0}><summary><span className="timeline-date">{entry.period}</span><span><strong>{entry.org}</strong><span className="timeline-role">{entry.role}</span></span><span className="expand-mark">+</span></summary><ul>{entry.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></details>)}</div>}
    {tab === 'education' && <div className="education-list">{EDUCATION.map(entry => <article key={entry.school}><span className="small-note">{entry.period}</span><h2>{entry.school}</h2><p>{entry.degree}</p>{entry.details.map(detail => <p className="muted" key={detail}>{detail}</p>)}</article>)}</div>}
    {tab === 'papers' && <div className="paper-list">{PUBLICATIONS.map(paper => <article key={paper.citation}><Sketch kind="idea"/><p>{paper.citation}</p>{paper.link && <a href={paper.link} target="_blank" rel="noreferrer">read the paper</a>}</article>)}</div>}
    {tab === 'skills' && <div className="skill-notes">{SKILLS.map(group => <article key={group.title}><h2>{group.title}</h2><p>{group.items.join(', ')}.</p></article>)}</div>}
  </div>
}

function IdeaRoom() {
  const [ideas, setIdeas] = useState<{ id: string; text: string; topic: string }[]>(() => {
    try { const saved: unknown = JSON.parse(localStorage.getItem('angela-ideas') || '[]'); return Array.isArray(saved) ? saved.filter(item => item && typeof item.id === 'string' && typeof item.text === 'string' && typeof item.topic === 'string') : [] } catch { return [] }
  })
  const [draft, setDraft] = useState('')
  const [topic, setTopic] = useState('AI')
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')
  function save(next: typeof ideas) { try { localStorage.setItem('angela-ideas', JSON.stringify(next)); setIdeas(next); setError('') } catch { setError('This browser could not save the note.') } }
  return <><p className="page-intro">A place for ideas before they have all the answers.</p><div className="idea-prompts"><span className="small-note">a few prompts to start with</span><p>What makes an AI product worth trusting?</p><p>What would I build if I started with the problem?</p><p>Which assumption should I test first?</p></div><div className="text-tabs" aria-label="Filter ideas">{['all', 'AI', 'product', 'anything'].map(value => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div><div className="idea-notes">{ideas.filter(item => filter === 'all' || item.topic === filter).map(item => <article key={item.id}><span className="small-note">{item.topic}</span><p>{item.text}</p><button className="quiet-button" onClick={() => save(ideas.filter(idea => idea.id !== item.id))}>remove note</button></article>)}</div><form className="idea-form" onSubmit={event => { event.preventDefault(); if (draft.trim()) { const next = [...ideas, { id: crypto.randomUUID(), text: draft.trim(), topic }]; try { localStorage.setItem('angela-ideas', JSON.stringify(next)); setIdeas(next); setDraft(''); setError('') } catch { setError('This browser could not save the note.') } } }}><label>A thought to keep<textarea value={draft} onChange={event => setDraft(event.target.value)} maxLength={1200} placeholder="What is on your mind?" required/></label><div><label>Filed under<select value={topic} onChange={event => setTopic(event.target.value)}><option>AI</option><option>product</option><option>anything</option></select></label><button className="outline-button" type="submit" disabled={!draft.trim()}>pin this thought</button></div><p className="small-note">Your notes stay in this browser. They are not published.</p>{error && <p role="alert">{error}</p>}</form></>
}

function WonderRoom() {
  const [stars, setStars] = useState<{ x: number; y: number }[]>([])
  const [name, setName] = useState('an unnamed constellation')
  const [saved, setSaved] = useState(false)
  function addStar(x: number, y: number) { setStars(previous => [...previous.slice(-39), { x, y }]); setSaved(false) }
  function download() {
    const lines = stars.map((point, index) => index ? `<line x1="${stars[index - 1].x}" y1="${stars[index - 1].y}" x2="${point.x}" y2="${point.y}" stroke="white" stroke-opacity=".5"/>` : '').join('')
    const dots = stars.map(point => `<circle cx="${point.x}" cy="${point.y}" r="3" fill="white"/>`).join('')
    const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440"><rect width="800" height="440" fill="#0b0b0b"/>${lines}${dots}</svg>`], { type: 'image/svg+xml' }))
    const link = document.createElement('a'); link.href = url; link.download = `${name.replace(/[^a-zA-Z0-9 -]/g, '').slice(0,60) || 'my-constellation'}.svg`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setSaved(true)
  }
  return <><p className="page-intro">What if a wandering thought became a constellation?</p><p className="muted">Click anywhere to leave a star. Keep going to connect the dots.</p><button className="constellation" aria-label="Add a star to your constellation. Click to place it, or press Enter for a surprise position." onClick={event => { if (event.detail === 0) { addStar(40 + Math.random() * 720, 40 + Math.random() * 360); return } const box = event.currentTarget.getBoundingClientRect(); addStar((event.clientX - box.left) / box.width * 800, (event.clientY - box.top) / box.height * 440) }}><svg viewBox="0 0 800 440" preserveAspectRatio="none" aria-hidden="true">{stars.map((point, index) => <g key={index}>{index > 0 && <line x1={stars[index - 1].x} y1={stars[index - 1].y} x2={point.x} y2={point.y}/>}<circle cx={point.x} cy={point.y} r="3"/><path d={`M${point.x - 7} ${point.y}h14M${point.x} ${point.y - 7}v14`}/></g>)}</svg>{!stars.length && <span>your universe starts with one dot.</span>}</button><label className="constellation-name">Give it a name<input value={name} onChange={event => setName(event.target.value)} maxLength={80}/></label><div className="inline-links"><button onClick={() => setStars(previous => previous.slice(0, -1))} disabled={!stars.length}>undo a star</button><button onClick={() => { setStars([]); setSaved(false) }} disabled={!stars.length}>start again</button><button onClick={download} disabled={!stars.length}>{saved ? 'saved!' : 'keep this constellation'}</button></div><p className="small-note">A tiny experiment. No right answer. Up to forty stars.</p></>
}

export default App
