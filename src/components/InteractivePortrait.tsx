import { useEffect, useRef, useState } from 'react'
import { Sketch } from './Sketch'

type Mood = 'idle' | 'wave' | 'pet'

export function InteractivePortrait({ active, reducedMotion, onEnter }: { active: boolean; reducedMotion: boolean; onEnter: () => void }) {
  const figure = useRef<HTMLDivElement>(null)
  const [mood, setMood] = useState<Mood>('idle')
  const moodRef = useRef<Mood>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastWave = useRef(0)

  function react(next: Mood, duration = 0) {
    clearTimeout(timer.current)
    moodRef.current = next
    setMood(next)
    if (duration) timer.current = setTimeout(() => { moodRef.current = 'idle'; setMood('idle') }, duration)
  }

  useEffect(() => {
    const element = figure.current
    if (!element) return
    let frame = 0
    let currentX = 0, currentY = 0, targetX = 0, targetY = 0
    let near = false
    function draw() {
      currentX += (targetX - currentX) * .1
      currentY += (targetY - currentY) * .1
      element!.style.setProperty('--head-turn', `${currentX * 5}deg`)
      element!.style.setProperty('--head-nod', `${currentY * 3}px`)
      element!.style.setProperty('--eye-x', `${currentX * 5}px`)
      element!.style.setProperty('--eye-y', `${currentY * 3}px`)
      if (Math.abs(currentX - targetX) + Math.abs(currentY - targetY) > .005) frame = requestAnimationFrame(draw)
      else frame = 0
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(draw) }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const box = element!.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width * 480
      const y = (event.clientY - box.top) / box.height * 560
      targetX = Math.max(-1, Math.min(1, (x - 225) / 330))
      targetY = Math.max(-1, Math.min(1, (y - 185) / 320))
      const nowNear = x > -50 && x < 510 && y > 20 && y < 525
      if (nowNear && !near && moodRef.current !== 'pet' && Date.now() - lastWave.current > 4000) {
        lastWave.current = Date.now(); react('wave', 1900)
      }
      near = nowNear
      schedule()
    }
    function reset() { targetX = 0; targetY = 0; near = false; react('idle'); schedule() }
    function leave(event: PointerEvent) { if (!event.relatedTarget) reset() }
    if (active && !reducedMotion) {
      window.addEventListener('pointermove', move, { passive: true })
      document.documentElement.addEventListener('pointerleave', leave)
      window.addEventListener('blur', reset)
    } else {
      react('idle')
      for (const name of ['--head-turn', '--head-nod', '--eye-x', '--eye-y']) element.style.removeProperty(name)
    }
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', reset)
      cancelAnimationFrame(frame); clearTimeout(timer.current)
    }
  }, [active, reducedMotion])

  return <div ref={figure} className={`portrait-figure interactive-portrait mood-${mood}`}>
    <Sketch kind="girl"/>
    <button className="head-hotspot" onClick={onEnter} aria-label="Tap Angela's head to explore her thoughts" aria-describedby="head-invitation"/>
    <button className="cat-hotspot" aria-label="Pet Jessica" onPointerEnter={event => { if (!reducedMotion && event.pointerType !== 'touch') react('pet') }} onPointerLeave={() => react('idle')} onFocus={() => { if (!reducedMotion) react('pet') }} onBlur={() => react('idle')} onClick={() => react('pet', 2600)}/>
    <button className="wave-hotspot" aria-label="Wave hello to Angela" onPointerEnter={event => { if (!reducedMotion && event.pointerType !== 'touch') react('wave', 1900) }} onClick={() => { if (!reducedMotion) react('wave', 1900) }}/>
    <span className="portrait-caption" aria-live="polite">{mood === 'pet' ? 'Jessica approves.' : mood === 'wave' ? 'oh, hi there!' : 'yep, that’s me.'}</span>
  </div>
}
