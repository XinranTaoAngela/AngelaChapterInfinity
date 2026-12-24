import type { CSSProperties } from 'react'
import { JessicaSketch, PersonalPortraitArtwork } from './PersonalSketch'

export type SketchKind = 'girl' | 'cat' | 'camera' | 'play' | 'idea' | 'work' | 'planet' | 'mail' | 'star' | 'home' | 'dive' | 'puzzle' | 'travel' | 'craft'

export function Sketch({ kind, className = '', style }: { kind: SketchKind; className?: string; style?: CSSProperties }) {
  if (kind === 'girl') return <PersonalPortraitArtwork className={className} style={style}/>
  if (kind === 'cat') return <JessicaSketch className={className} style={style}/>

  return <svg className={`sketch ${className}`} style={style} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'camera' && <><path d="M18 42L37 42L44 30L74 29L83 41L105 42L103 95L17 94Z"/><circle cx="60" cy="67" r="20"/><path d="M47 68C45 51 70 49 73 65M25 51L33 51M88 51L94 51M37 21L39 12M63 18L67 8M88 26L97 17"/><path d="M21 99L98 101" opacity=".4"/></>}
    {kind === 'play' && <><path d="M22 52L62 31L100 48L61 70ZM22 52L23 84L61 105L61 70M61 105L101 82L100 48"/><path d="M39 42L39 32C40 25 56 25 56 33L56 40M67 42L67 32C69 26 84 28 84 35L84 43M35 60L35 49C37 42 51 44 52 50L52 60M65 59L65 50C67 43 81 43 82 50L82 60"/><path d="M15 24L18 13M99 26L108 19M54 13L57 5"/></>}
    {kind === 'idea' && <><path d="M42 79C44 62 25 60 26 40C28 5 91 8 92 41C93 59 74 63 74 78ZM45 87L72 86M49 95L69 94M54 103L63 103M54 78L51 49L62 57L72 47L65 78"/><path d="M60 5L60 0M15 26L5 20M101 24L113 18M15 53L4 57M103 53L115 58"/></>}
    {kind === 'work' && <><path d="M19 28L100 26L102 79L18 80ZM25 35L94 34L94 71L25 72ZM52 80L49 91L74 91L70 79M10 99L110 98M19 100L16 116M101 100L104 116"/><path d="M34 46L45 52L35 60M54 60L68 60M6 88L10 70L15 70M105 87L113 64L117 65"/></>}
    {kind === 'planet' && <><path d="M33 36C49 14 84 26 92 50C103 80 78 104 53 96C32 90 20 59 33 36Z"/><path d="M30 51C-11 66 10 89 58 70C103 53 126 23 88 37M19 81C42 88 95 57 106 40"/><path d="M17 20L20 10L23 20L33 23L23 26L20 36L17 26L7 23ZM99 97L102 89L105 97L114 100L105 103L102 112L99 103L90 100M54 38L49 44"/></>}
    {kind === 'mail' && <><path d="M12 33L106 31L107 93L14 94ZM13 35L60 68L105 33M15 91L46 60M105 91L75 59"/><path d="M66 17C55 7 51 21 66 28C83 20 76 8 66 17Z"/></>}
    {kind === 'star' && <path d="M59 12L69 46L105 58L70 68L60 106L48 69L13 58L49 47Z"/>}
    {kind === 'home' && <><path d="M16 55L59 17L105 55M27 47L28 104L91 103L92 45M48 102L48 69L70 68L70 102M80 33L80 18L94 18L94 45"/></>}
    {kind === 'dive' && <><path d="M13 44Q60 31 105 43L102 76Q82 93 65 76L59 65L53 76Q33 94 17 76ZM25 49L48 48L46 72L26 73ZM71 49L94 50L92 73L73 72ZM107 61L113 59L112 22L102 22"/><circle cx="87" cy="18" r="6"/><circle cx="70" cy="6" r="3"/></>}
    {kind === 'puzzle' && <path d="M17 20L48 20C40-1 78-1 70 20L100 20L100 49C78 40 78 79 100 70L100 100L69 100C79 78 39 78 49 100L18 100L18 70C40 80 40 40 18 50Z"/>}
    {kind === 'travel' && <><path d="M22 40L97 39L100 99L20 100ZM44 39L44 25L74 24L75 39M36 42L35 98M83 40L84 97M29 101L29 110M90 100L90 109M48 59L68 55L73 74L53 79Z"/><path d="M78 16L98 5L90 25L87 17Z"/></>}
    {kind === 'craft' && <><circle cx="27" cy="85" r="14"/><circle cx="65" cy="88" r="14"/><path d="M35 73L88 15L76 52L58 77M55 77L26 16L50 34L63 58M80 85L109 86M85 99L105 104"/><circle cx="54" cy="59" r="3"/></>}
  </svg>
}
