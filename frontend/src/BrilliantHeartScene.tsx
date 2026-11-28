import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(MotionPathPlugin)

export type HeartSceneState = 'idle' | 'interacting' | 'submitting' | 'approaching' | 'offering' | 'accepted' | 'hugging' | 'celebrating' | 'rejected' | 'returning' | 'transitioning'
const heartPath = 'M310 474C244 417 102 316 102 185c0-74 55-124 124-124 45 0 78 24 84 58 6-34 39-58 84-58 69 0 124 50 124 124 0 131-142 232-208 289Z'
const brilliant = 'Brilliant'.split('')
type Particle = { x: number; y: number; size: number; delay: number; duration: number; color: string }

export function GlowingParticles({ celebration }: { celebration: boolean }) {
  const particles = useMemo<Particle[]>(() => Array.from({ length: 22 }, (_, index) => ({ x: 7 + ((index * 37) % 86), y: 8 + ((index * 53) % 84), size: 2 + (index % 4), delay: -(index % 7) * .8, duration: 5 + (index % 5), color: ['#f6d675', '#e9a0aa', '#70ba9a', '#fff0c8'][index % 4] })), [])
  return <div className={`heart-particles ${celebration ? 'particles-celebrate' : ''}`} aria-hidden="true">{particles.map((particle, index) => <i key={index} className="heart-particle" style={{ '--x': `${particle.x}%`, '--y': `${particle.y}%`, '--size': `${particle.size}px`, '--delay': `${particle.delay}s`, '--duration': `${particle.duration}s`, '--particle': particle.color } as CSSProperties}/>)}</div>
}

export function AnimatedBrilliantText({ textRef }: { textRef: React.RefObject<SVGGElement | null> }) {
  return <g ref={textRef} className="brilliant-word" aria-label="Brilliant">{brilliant.map((letter, index) => <text key={`${letter}-${index}`} x={index < 4 ? 198 + index * 28 : 307 + (index - 4) * 28} y="282" className="brilliant-letter">{letter}</text>)}</g>
}

export function InteractiveGlow({ onMove }: { onMove: (event: PointerEvent<HTMLDivElement>) => void }) {
  return <div className="interactive-glow" onPointerMove={onMove} onPointerLeave={event => event.currentTarget.style.setProperty('--orb-opacity', '0')} aria-hidden="true"><i className="cursor-orb"/></div>
}

export function BrilliantHeartScene({ state }: { state: HeartSceneState }) {
  const sceneRef = useRef<HTMLDivElement>(null), heartRef = useRef<SVGPathElement>(null), travelerRef = useRef<SVGCircleElement>(null), textRef = useRef<SVGGElement>(null), auraRef = useRef<SVGPathElement>(null), timelineRef = useRef<gsap.core.Timeline | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const celebrating = ['approaching', 'offering', 'accepted', 'hugging', 'celebrating'].includes(state)
  const mode = celebrating ? 'celebration' : state === 'submitting' ? 'submitting' : state === 'rejected' ? 'rejected' : 'ambient'
  useEffect(() => { const query = window.matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReducedMotion(query.matches); update(); query.addEventListener('change', update); return () => query.removeEventListener('change', update) }, [])
  useEffect(() => { const pause = () => document.hidden ? timelineRef.current?.pause() : timelineRef.current?.play(); document.addEventListener('visibilitychange', pause); return () => document.removeEventListener('visibilitychange', pause) }, [])
  useEffect(() => {
    if (!heartRef.current || !travelerRef.current || !textRef.current || !auraRef.current) return
    timelineRef.current?.kill()
    const path = heartRef.current, traveler = travelerRef.current, word = textRef.current, aura = auraRef.current, letters = word.querySelectorAll('.brilliant-letter'), length = path.getTotalLength()
    if (reducedMotion) { gsap.set([path, aura], { strokeDasharray: 'none', strokeDashoffset: 0, opacity: 1 }); gsap.set(letters, { opacity: 1, y: 0 }); return }
    const context = gsap.context(() => {
      const timeline = gsap.timeline(); timelineRef.current = timeline
      gsap.set(path, { strokeDasharray: length }); gsap.set([traveler, ...letters], { opacity: 0 }); gsap.set(letters, { y: 14 }); gsap.set(aura, { opacity: .06 })
      if (mode === 'ambient') {
        timeline.set(path, { strokeDashoffset: length, opacity: 0 }).set(aura, { opacity: 0 }).set(traveler, { opacity: 0 })
          .to([path, aura], { strokeDashoffset: 0, opacity: 1, duration: 3.5, ease: 'power2.inOut' }, 0)
          .to(traveler, { opacity: 1, duration: .2 }, .18)
          .to(traveler, { duration: 3.4, ease: 'none', motionPath: { path, align: path, alignOrigin: [0.5, 0.5] } }, .18)
          .to(letters, { opacity: 1, y: 0, duration: .5, stagger: .14, ease: 'power2.out' }, 3.15)
          .to({}, { duration: 3.1 })
          .to(letters, { opacity: 0, y: -8, duration: .8, stagger: .06, ease: 'power1.in' })
          .to([path, aura, traveler], { opacity: 0, duration: 1.15, ease: 'power1.inOut' }, '<.12')
          .set(traveler, { x: 0, y: 0 }).repeat(-1).repeatDelay(.15)
      } else if (mode === 'submitting') {
        timeline.set([path, aura], { strokeDashoffset: 0, opacity: 1 }).set(letters, { opacity: 1, y: 0 }).set(traveler, { opacity: 1 })
          .to(traveler, { duration: 2.6, repeat: -1, ease: 'none', motionPath: { path, align: path, alignOrigin: [0.5, 0.5] } })
      } else if (mode === 'celebration') {
        timeline.set([path, aura], { strokeDashoffset: 0, opacity: 1 }).set(letters, { opacity: 0, y: 14 }).set(traveler, { opacity: 1 })
          .to(aura, { opacity: .36, duration: 1.3, ease: 'sine.inOut' }, 0)
          .to(traveler, { duration: 1.45, ease: 'none', motionPath: { path, align: path, alignOrigin: [0.5, 0.5] } }, 0)
          .to(letters, { opacity: 1, y: 0, duration: .48, stagger: .13, ease: 'power2.out' }, 1.35)
          .to(aura, { opacity: .12, duration: 1.5, ease: 'sine.inOut' }, 3.15)
      } else { timeline.set([path, aura], { strokeDashoffset: 0, opacity: .8 }).set(letters, { opacity: 1, y: 0 }).to([path, aura], { opacity: .5, duration: .5, yoyo: true, repeat: 1 }) }
    }, sceneRef)
    return () => { timelineRef.current?.kill(); context.revert() }
  }, [mode, reducedMotion])
  const moveGlow = (event: PointerEvent<HTMLDivElement>) => { const scene = sceneRef.current; if (!scene) return; const rect = scene.getBoundingClientRect(), x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)), y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)); scene.style.setProperty('--mouse-x', `${x}%`); scene.style.setProperty('--mouse-y', `${y}%`); scene.style.setProperty('--orb-opacity', '1'); scene.style.setProperty('--tilt-x', `${(x - 50) / 45}deg`); scene.style.setProperty('--tilt-y', `${(50 - y) / 55}deg`) }
  return <div ref={sceneRef} className={`brilliant-heart-scene scene-${state} ${celebrating ? 'scene-celebrating' : ''}`} role="img" aria-label="A glowing heart with the word Brilliant"><div className="scene-radial-light"/><GlowingParticles celebration={celebrating}/><InteractiveGlow onMove={moveGlow}/><svg className="heart-art" viewBox="0 0 620 540" aria-hidden="true"><defs><linearGradient id="heart-stroke" x1="120" y1="90" x2="500" y2="460" gradientUnits="userSpaceOnUse"><stop stopColor="#efb8bd"/><stop offset=".42" stopColor="#f6d675"/><stop offset="1" stopColor="#76c39e"/></linearGradient><filter id="heart-glow" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="3.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path ref={auraRef} d={heartPath} className="heart-aura"/><path d={heartPath} className="heart-outline heart-outline-soft"/><path ref={heartRef} d={heartPath} className="heart-outline heart-outline-drawn"/><circle ref={travelerRef} r="7" className="heart-traveler" filter="url(#heart-glow)"/><AnimatedBrilliantText textRef={textRef}/>{celebrating && <g className="celebration-sparks">{Array.from({ length: 14 }, (_, index) => <circle key={index} cx={100 + (index * 79) % 420} cy={100 + (index * 47) % 320} r={index % 3 + 2}/>)}</g>}</svg></div>
}
