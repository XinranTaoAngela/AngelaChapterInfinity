import type { CSSProperties } from 'react'

export type SketchKind = 'girl' | 'cat' | 'camera' | 'play' | 'idea' | 'work' | 'planet' | 'mail' | 'star' | 'home' | 'dive' | 'puzzle' | 'travel' | 'craft'

export function Sketch({ kind, className = '', style }: { kind: SketchKind; className?: string; style?: CSSProperties }) {
  if (kind === 'girl') return <svg className={`sketch girl-sketch ${className}`} style={style} viewBox="0 0 480 560" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g className="girl-head"><g className="girl-hair">
      <path d="M126 336C80 300 98 254 92 202C83 138 103 76 157 53C196 18 267 33 300 65C348 79 362 132 352 185C367 231 344 263 363 308C373 344 347 374 315 377" />
      <path d="M137 319C105 291 128 252 118 218C103 160 117 104 157 88M307 95C347 138 322 180 337 219C353 267 321 294 339 327" />
      <path d="M120 311C97 359 127 384 155 379M330 326C352 368 322 390 297 378" />
      <path d="M149 151C178 133 193 103 199 77C215 117 250 142 297 151M199 77C221 80 232 92 241 106" />
      <path d="M143 160C129 166 133 194 148 199M300 159C315 155 317 188 301 198" />
    </g>
    <path d="M148 148C139 220 152 261 204 280C253 294 299 246 299 153" />
    <g className="girl-eyes"><path d="M167 180Q179 172 191 179M252 177Q265 170 277 179" strokeWidth="2"/><g className="girl-pupils"><ellipse cx="180" cy="192" rx="3.5" ry="6" fill="currentColor" stroke="none"/><ellipse cx="264" cy="191" rx="3.5" ry="6" fill="currentColor" stroke="none"/></g></g>
    <path d="M221 191L216 214L224 216M207 236Q222 247 241 233" /></g>
    <path d="M199 277L196 306M249 274L252 303" />
    <path d="M196 300Q221 321 252 300L275 313L249 345L223 328L202 347L176 314Z" />
    <path d="M177 313Q154 316 140 327M274 313Q317 322 340 340M145 370L129 499M301 372L319 499M60 500Q226 512 391 498M222 330L224 499" />
    <path d="M158 402L193 403L191 439Q176 449 159 438Z" strokeWidth="1.8" />
    <circle cx="233" cy="368" r="2"/><circle cx="234" cy="407" r="2"/><circle cx="234" cy="451" r="2"/>
    <g className="rest-arm-left"><path d="M140 327Q104 338 90 371L57 495M91 421L79 470"/></g>
    <g className="rest-arm-right"><path d="M340 340Q354 354 359 373L392 494M348 417L366 472"/></g>
    <g className="waving-arm">
      <path d="M148 327Q126 326 111 347L76 318L69 284L40 288L41 334Q43 349 60 364L104 405Q125 417 143 397L155 371" fill="#0b0b0b"/>
      <path d="M40 289Q54 294 69 285M62 342L103 379" opacity=".6"/>
      <g className="waving-hand"><path d="M43 290L36 265L22 247Q17 239 23 237Q28 235 33 242L40 250L31 219Q29 212 34 211Q39 211 41 218L48 238L43 206Q42 198 48 198Q53 198 54 206L58 236L60 208Q61 200 66 202Q70 203 69 211L67 240L73 221Q75 215 79 218Q83 220 79 230L72 265Q69 281 62 291" fill="#0b0b0b"/><path d="M45 255Q57 250 63 262" strokeWidth="1.5"/></g>
      <g className="wave-lines"><path d="M13 214L6 208M85 205L94 196M15 195L10 182" strokeWidth="1.5"/><text x="24" y="177" stroke="none" fill="currentColor" fontSize="20">hi!</text></g>
    </g>
    <g className="cat-rig"><g className="shoulder-cat" transform="translate(280 300) rotate(-8)"><path d="M0 48C-10 30 1 18 7 17L5-10L25 5Q39 0 48 6L64-8L61 23C78 55 49 72 18 63M15 62C-14 80-38 54-23 42C-12 32-3 45-12 49"/><path d="M17 27L24 29M43 28L50 24M32 35L35 39L39 34M35 39Q28 47 23 40M35 39Q43 45 46 39M6 35L-7 32M8 42L-5 44M53 34L69 30M53 42L69 43" strokeWidth="1.8"/></g></g>
    <g className="petting-arm"><path d="M342 341Q366 350 378 377L396 414Q400 430 385 437Q371 440 361 421L317 334L302 321L321 307L340 326L370 376" fill="#0b0b0b"/><path d="M303 321L320 307"/>
      <g className="petting-hand"><path d="M304 321L290 310Q281 307 276 301Q274 297 280 295L299 301L288 291Q283 287 288 283Q292 280 299 286L309 292L301 282Q297 276 302 274Q308 273 313 281L324 296Q333 300 321 308" fill="#0b0b0b"/><path d="M306 300L297 294" strokeWidth="1.5"/></g>
    </g>
    <g className="cat-delight"><path d="M349 269C337 256 329 274 349 283C368 272 359 257 349 269Z" strokeWidth="1.6"/><text x="361" y="305" stroke="none" fill="currentColor" fontSize="18">purrr</text></g>
    <path className="thought-line" d="M227 48C213 24 241 15 250 27C260 39 236 47 233 26C228 1 261-1 278 12" strokeDasharray="3 7" opacity=".6" />
    <path d="M53 507Q219 520 407 506" opacity=".25" strokeWidth="1.5" />
  </svg>

  return <svg className={`sketch ${className}`} style={style} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'cat' && <><path d="M22 64L17 22L42 38Q60 31 77 39L101 20L96 67C105 93 82 104 59 104C34 104 14 89 22 64Z"/><path d="M33 62Q40 68 47 61M74 62Q82 68 88 60M54 74L60 79L66 73ZM60 79Q51 91 44 82M60 79Q68 90 75 81M29 76L9 73M30 84L11 89M89 74L111 70M88 83L109 88"/><path d="M37 99C20 119 3 104 10 94"/></>}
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
