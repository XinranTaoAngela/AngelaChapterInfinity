import { useId } from 'react'
import type { CSSProperties } from 'react'

const original = `${import.meta.env.BASE_URL}illustrations/angela-jessica-original.png`

// Use Angela's actual pixels. SVG viewports show only the drawings, and the
// display filter turns black ink into white without redrawing the artwork.
export function JessicaSketch({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const ink = `cat-ink-${useId().replace(/:/g, '')}`
  return <svg className={`sketch personal-cat ${className}`} style={style} viewBox="1340 470 550 400" overflow="hidden" aria-hidden="true">
    <defs><InkFilter id={ink}/></defs>
    <image filter={`url(#${ink})`} href={original} width="2388" height="1668"/>
  </svg>
}

export function PersonalPortraitArtwork({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const ink = `girl-ink-${useId().replace(/:/g, '')}`
  return <svg className={`sketch girl-sketch personal-portrait ${className}`} style={style} viewBox="0 0 480 560" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <defs><InkFilter id={ink}/></defs>
    <g className="original-girl">
      <svg x="56" y="30" width="295" height="457" viewBox="325 125 910 1410" overflow="hidden">
        <image filter={`url(#${ink})`} href={original} width="2388" height="1668"/>
      </svg>
    </g>
    <g className="original-wave">
      <path d="M128 420Q100 427 80 400L51 347L76 331L109 371" fill="var(--bg)"/>
      <g className="original-wave-hand">
        <path d="M52 347L39 321L25 303Q21 296 27 294Q32 293 40 304L39 276Q39 269 44 269Q50 269 50 278L53 302L57 269Q58 262 63 264Q68 265 67 273L65 302L75 280Q78 274 82 278Q86 281 82 288L73 313L85 302Q91 298 94 303Q96 307 90 313L80 329Q74 341 66 343" fill="var(--bg)"/>
        <path d="M17 278L10 272M85 257L92 248" strokeWidth="2"/>
      </g>
    </g>
    <g className="original-cat-rig">
      <svg x="356" y="382" width="137" height="100" viewBox="1340 470 550 400" overflow="hidden">
        <image filter={`url(#${ink})`} href={original} width="2388" height="1668"/>
      </svg>
    </g>
    <g className="original-pet" transform="translate(18 58)">
      <path d="M315 412Q347 425 362 393L379 353L367 341L342 376" fill="var(--bg)"/>
      <g className="original-pet-hand"><path d="M368 343L372 328Q374 323 383 323L402 326Q408 328 405 332L386 332L404 337Q408 340 404 343L383 339L394 346Q398 350 394 352L379 346" fill="var(--bg)"/></g>
      <path d="M435 290C424 279 414 293 435 306C458 293 446 279 435 290Z" strokeWidth="2"/>
    </g>
  </svg>
}

function InkFilter({ id }: { id: string }) {
  return <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.2126 -0.7152 -0.0722 0 1" result="inkAlpha"/>
    <feFlood floodColor="currentColor" result="inkColor"/>
    <feComposite in="inkColor" in2="inkAlpha" operator="in"/>
  </filter>
}
