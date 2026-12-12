import { useEffect, useRef, useState } from 'react'
import { Sketch } from './Sketch'
import { portfolioAlbums } from '../data/photos'

type Memory = { id: string; album: string; image: Blob; caption: string }
type DisplayMemory = Memory & { url: string }

function openAlbum(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('angela-memories', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('photos', { keyPath: 'id' })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function albumAction<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openAlbum()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('photos', mode)
    const request = action(transaction.objectStore('photos'))
    transaction.oncomplete = () => { db.close(); resolve(request.result) }
    transaction.onerror = () => { db.close(); reject(transaction.error) }
    transaction.onabort = () => { db.close(); reject(transaction.error) }
  })
}

export function MemoryAlbum({ album, emptyLabel }: { album: string; emptyLabel: string }) {
  const [photos, setPhotos] = useState<DisplayMemory[]>([])
  const [flipped, setFlipped] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [ready, setReady] = useState(false)
  const [color, setColor] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const objectUrls = useRef<string[]>([])
  const activeAlbum = useRef(album)
  activeAlbum.current = album

  useEffect(() => {
    let active = true
    setPhotos([]); setReady(false); setError(''); setFlipped(null)
    albumAction('readonly', store => store.getAll()).then((all: Memory[]) => {
      if (!active) return
      const loaded = all.filter(photo => photo.album === album).map(photo => ({ ...photo, url: URL.createObjectURL(photo.image) }))
      objectUrls.current = loaded.map(photo => photo.url)
      setPhotos(loaded); setReady(true)
    }).catch(() => { if (active) { setError('This browser could not open local photo storage.'); setReady(true) } })
    return () => { active = false; objectUrls.current.forEach(URL.revokeObjectURL); objectUrls.current = [] }
  }, [album])

  async function addPhoto(file: File) {
    setError('')
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) { setError('Choose a JPG, PNG, WebP or GIF photo.'); return }
    if (file.size > 12 * 1024 * 1024) { setError('Choose a photo smaller than 12 MB.'); return }
    setBusy(true)
    const targetAlbum = album
    const photo: Memory = { id: crypto.randomUUID(), album, image: file, caption: caption.trim() }
    try {
      await albumAction('readwrite', store => store.put(photo))
      if (activeAlbum.current !== targetAlbum) return
      const url = URL.createObjectURL(file)
      objectUrls.current.push(url)
      setPhotos(previous => [...previous, { ...photo, url }]); setCaption('')
    } catch { setError('The photo could not be saved. Local storage may be full or unavailable.') }
    finally { setBusy(false); if (input.current) input.current.value = '' }
  }

  async function removePhoto(photo: DisplayMemory) {
    try {
      await albumAction('readwrite', store => store.delete(photo.id))
      URL.revokeObjectURL(photo.url)
      setPhotos(previous => previous.filter(item => item.id !== photo.id))
    } catch { setError('This photo could not be removed. Try again.') }
  }

  const suppliedPhotos = portfolioAlbums[album] || []

  return <div className={`memory-album ${color ? 'in-color' : ''}`}>
    {(suppliedPhotos.length > 0 || photos.length > 0) && <div className="album-controls"><span className="small-note">tap a photo to turn it over</span><button className="quiet-button" aria-pressed={color} onClick={() => setColor(!color)}>{color ? 'back to black & white' : 'a little color?'}</button></div>}
    <div className="photo-grid">
      {suppliedPhotos.map((photo, index) => <figure className={`memory-photo supplied-photo ${flipped === photo.id ? 'is-flipped' : ''}`} key={photo.id} style={{ '--tilt': `${index % 2 ? 2 : -2}deg` } as React.CSSProperties}>
        <button className="photo-flip" type="button" onClick={() => setFlipped(flipped === photo.id ? null : photo.id)} aria-label={`${flipped === photo.id ? 'Show photo' : 'Read note'}: ${photo.label}`} aria-pressed={flipped === photo.id}>
          <span className="photo-inner"><span className="photo-front"><img src={photo.url} alt={photo.alt} loading="lazy" decoding="async" style={{ objectPosition: photo.position }} /><span className="hand">{photo.label}</span></span><span className="photo-back"><Sketch kind={album === 'cat' ? 'cat' : 'star'}/><span className="hand">{photo.caption}</span><small>tap to turn back</small></span></span>
        </button>
      </figure>)}
      {photos.map((photo, index) => <figure className={`memory-photo ${flipped === photo.id ? 'is-flipped' : ''}`} key={photo.id} style={{ '--tilt': `${index % 2 ? 3 : -3}deg` } as React.CSSProperties}>
        <button className="photo-flip" type="button" onClick={() => setFlipped(flipped === photo.id ? null : photo.id)} aria-label={`${flipped === photo.id ? 'Show photo' : 'Read note'}: ${photo.caption || 'A little memory'}`} aria-pressed={flipped === photo.id}>
          <span className="photo-inner"><span className="photo-front"><img src={photo.url} alt={photo.caption || 'A personal photo added to this album'} /><span className="hand">a little moment.</span></span><span className="photo-back"><Sketch kind="star"/><span className="hand">{photo.caption || 'Some moments don’t need a caption.'}</span><small>tap to turn back</small></span></span>
        </button>
        <button className="remove-photo quiet-button" type="button" onClick={() => void removePhoto(photo)}>Remove photo</button>
      </figure>)}
      {!photos.length && !suppliedPhotos.length && <div className="empty-photo"><span className="photo-tape"/><Sketch kind={album === 'cat' ? 'cat' : 'camera'}/><p className="hand">{emptyLabel}</p><span className="small-note">{ready ? 'your real photos belong here' : 'opening the album…'}</span></div>}
    </div>
    <details className="local-editor"><summary>Add your own photos</summary><p>Preview your photos here. Saved only in this browser, not published to the website.</p><label>A note for the back<input value={caption} onChange={event => setCaption(event.target.value)} maxLength={240} placeholder="Where was this? What do you remember?" /></label><input ref={input} className="file-input" type="file" accept="image/jpeg,image/png,image/webp,image/gif" aria-label="Choose a photo" disabled={busy || !ready} onChange={event => { const file = event.target.files?.[0]; if (file) void addPhoto(file) }} /><p className="small-note">JPG, PNG, WebP or GIF · up to 12 MB · {busy ? 'Saving…' : 'Tap a saved photo to read its back.'}</p></details>
    {error && <p role="alert" className="error-message">{error}</p>}
  </div>
}
