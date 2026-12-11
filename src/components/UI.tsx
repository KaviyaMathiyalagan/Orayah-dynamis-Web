import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../lib/motionPreference'
import { ArrowUpRight, X } from 'lucide-react'

export function Brand({ compact = false, surface = 'green' }: { compact?: boolean; surface?: 'green' | 'white' }) {
  const mount = useRef<HTMLSpanElement>(null)
  const endReveal = useRef(0)
  const [phase, setPhase] = useState<'waiting' | 'reveal' | 'rest'>('waiting')
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    const el = mount.current
    if (!el || reduced || phase !== 'waiting' || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setPhase('reveal'); observer.disconnect() }
    }, { threshold: .2 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [phase, reduced])
  const moving = !reduced && phase === 'reveal'
  useEffect(() => () => window.clearTimeout(endReveal.current), [])
  return <span ref={mount} className={`brand official-brand ${compact ? 'brand-compact' : ''}`}>
    <span className="official-brand-plaque"><span className="official-brand-art"><img width={864} height={240} draggable={false} decoding="async"
      src={`/brand/orayah-${moving ? 'reveal-' : ''}on-${surface}.png`}
      alt="ORAYAH — Reduce • Generate • Optimise • Store • Empower"
      onLoad={() => { if (moving && !endReveal.current) endReveal.current = window.setTimeout(() => setPhase('rest'), 1240) }}
      onError={e => { if (moving) setPhase('rest'); else if (!e.currentTarget.src.endsWith('/brand/orayah-official.png')) e.currentTarget.src = '/brand/orayah-official.png' }}/>
    </span></span>
  </span>
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-line" />{children}</div>
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = usePrefersReducedMotion()
  return <motion.div className={className} initial={reducedMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.07 }} transition={{ duration: 0.58, delay, ease: [0.2, 0.6, 0.2, 1] }}>{children}</motion.div>
}

export function RoundArrow({ size = 18 }: { size?: number }) {
  return <span className="round-arrow" aria-hidden="true"><ArrowUpRight size={size} strokeWidth={1.6} /></span>
}

export function Modal({ title, children, onClose, className = '' }: { title: string; children: ReactNode; onClose: () => void; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    const oldOverflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { dialog?.close(); document.body.style.overflow = oldOverflow }
  }, [])
  return createPortal(<dialog ref={ref} aria-labelledby={titleId} className={`modal ${className}`} onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === ref.current) { const r = ref.current!.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose() } }}>
    <h2 className="sr-only" id={titleId}>{title}</h2>
    <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog" autoFocus><X size={20}/></button>
    {children}
  </dialog>, document.body)
}
