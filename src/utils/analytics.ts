type PageView = { path: string; title: string; referrer: string }
type GoatCounter = { no_onload: boolean; no_events: boolean; count?: (view: PageView) => void }
declare global { interface Window { goatcounter?: GoatCounter } }

const pages: Record<string, string> = {
  home: 'Hello', mind: 'Mind map', me: 'About Angela', cat: 'Jessica',
  life: 'Little joys', ideas: 'Ideas', work: 'Career', wonder: 'Wonder', contact: 'Contact',
}

/** No notes, photos, query strings, email addresses, or visitor identifiers are sent. */
export function createPageTracker(endpoint: string) {
  let previous = ''
  let started = false
  let failed = false
  let queue: PageView[] = []
  const validEndpoint = /^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/.test(endpoint)

  function excluded() {
    if (!validEndpoint || window.location.hostname !== 'xinrantaoangela.github.io') return true
    try { return localStorage.getItem('angela-analytics-exclude') === 'true' } catch { return false }
  }
  function flush() {
    if (!window.goatcounter?.count || excluded()) return
    const pending = queue; queue = []
    for (const view of pending) {
      try { window.goatcounter.count(view) } catch { /* Analytics must never interrupt the portfolio. */ }
    }
  }
  return (place: string) => {
    if (!Object.hasOwn(pages, place) || excluded() || failed || previous === place) return
    previous = place
    let referrer = ''
    if (!started && document.referrer) {
      try { const source = new URL(document.referrer); if (source.hostname !== window.location.hostname) referrer = source.origin } catch { /* Ignore malformed referrers. */ }
    }
    queue.push({ path: place === 'home' ? '/' : `/${place}`, title: pages[place], referrer })
    queue = queue.slice(-20)
    if (!started) {
      started = true
      window.goatcounter = { no_onload: true, no_events: true }
      const script = document.createElement('script')
      script.src = 'https://gc.zgo.at/count.js'
      script.async = true
      script.dataset.goatcounter = endpoint
      script.onload = flush
      script.onerror = () => { failed = true; queue = [] }
      document.head.append(script)
    }
    flush()
  }
}
