import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Mail, Phone } from 'lucide-react'
import { Eyebrow, Modal, Reveal } from './UI'
import { usePrefersReducedMotion } from '../lib/motionPreference'

const portrait = '/images/mentor/dr-e-latha-mercy.png'
const researchAreas = ['Power Systems', 'Power Electronics and Inverters', 'Renewable Energy Systems', 'Power Quality']
const experience = [
  ['Lecturer', 'Directorate of Technical Education, Tamil Nadu', 'Since 1988'],
  ['Associate Professor', 'Government College of Technology, Coimbatore', '2010–2013'],
  ['Professor', 'Government College of Technology, Coimbatore', 'Since May 2013'],
  ['Head of the Department', 'EEE', 'Since July 2019'],
]

export function Mentor() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()
  return <section id="mentor" aria-label="Our Mentor" className="section-space border-t border-[#dce4d9] bg-white">
    <div className="page-shell">
      <Reveal><div className="section-heading"><div><Eyebrow>OUR MENTOR</Eyebrow><h2 style={{ fontWeight: 700 }}>Guided by</h2></div></div></Reveal>
      <Reveal className="group relative grid items-center gap-7 md:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] md:gap-[6vw]">
        <button ref={trigger} type="button" className="absolute inset-0 z-10 w-full rounded-sm bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest" aria-label="View mentor profile of Dr. E. Latha Mercy" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}/>
          <figure className="relative mx-auto w-full max-w-[300px] border border-[#bfcfbc] bg-[#f4f6f4] p-2.5 sm:p-3.5 md:mx-0">
            <span aria-hidden="true" className="absolute -top-px -left-px h-9 w-9 border-t-2 border-l-2 border-forest"/>
            <div className="aspect-[276/354] overflow-hidden border border-[#d6e0d2] bg-white"><img src={portrait} width={276} height={354} alt="Portrait of Dr. E. Latha Mercy" loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015]"/></div>
            <span aria-hidden="true" className="absolute -right-px -bottom-px h-9 w-9 border-r-2 border-b-2 border-[#84a57a]"/>
            <span aria-hidden="true" className="absolute right-5 bottom-5 grid size-8 place-items-center rounded-full border border-white/50 bg-forest/85 text-white"><ArrowUpRight size={15}/></span>
          </figure>
        <div className="min-w-0 max-w-2xl">
          <h2 id="mentor-heading" className="text-[clamp(1.8rem,3vw,3.5rem)] leading-[1.12] font-medium tracking-[-.055em] text-charcoal">Dr. E. Latha Mercy</h2>
          <div className="mt-6 border-l-2 border-[#92ad86] pl-4 text-[13px] leading-6 text-[#586a58] sm:text-sm">
            <p><strong className="font-semibold text-charcoal">Professor and Head,</strong> Department of Electrical and Electronics Engineering (EEE)</p>
            <p className="mt-1">Government College of Technology, Coimbatore</p>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-forest"><BadgeCheck size={17} strokeWidth={1.5} aria-hidden="true"/>Recognized Supervisor – Anna University</p>
          <p className="mt-4 inline-flex items-center gap-2.5 rounded-sm bg-[#edf3e9] px-3 py-2 text-xs leading-5 font-medium text-forest"><strong className="text-xl leading-none font-semibold tracking-tight">38+</strong> Years of Academic and Professional Experience</p>
        </div>
      </Reveal>
    </div>
    <AnimatePresence onExitComplete={() => requestAnimationFrame(() => trigger.current?.focus({preventScroll:true}))}>{open && <Modal key="mentor-profile" title="Dr. E. Latha Mercy — mentor profile" onClose={() => setOpen(false)}>
      <motion.div initial={reduced ? false : {opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:reduced?1:0,y:reduced?0:5}} transition={{duration:reduced?0:.2,ease:'easeOut'}}>
        <div className="flex items-center gap-4 border-b border-[#d6e1d1] bg-[#f1f5ed] px-5 py-6 pr-11 sm:gap-5 sm:px-8 sm:py-7"><img src={portrait} width={276} height={354} alt="Dr. E. Latha Mercy" className="w-16 shrink-0 rounded-sm border border-[#c7d6c1] sm:w-20"/><div><Eyebrow>Our Mentor</Eyebrow><h3 className="mt-2 text-[clamp(1.4rem,2.7vw,2.3rem)] leading-tight font-medium tracking-[-.045em] text-charcoal">Dr. E. Latha Mercy</h3><p className="mt-1.5 text-xs font-medium text-forest sm:text-sm">Professor and Head, EEE</p></div></div>
        <div className="space-y-6 px-5 py-6 sm:px-8 sm:py-7">
          <section><h4 className="little-label text-[#627760]">Academic Qualifications</h4><p className="mt-2 text-base font-medium text-charcoal">B.E., M.E., Ph.D.</p></section>
          <section><h4 className="little-label text-[#627760]">Research Areas</h4><ul className="mt-2.5 flex flex-wrap gap-2">{researchAreas.map(area => <li key={area} className="rounded-sm border border-[#d5e0d1] bg-[#f7faf4] px-3 py-1.5 text-xs leading-5 text-[#425c44]">{area}</li>)}</ul></section>
          <section><h4 className="little-label text-[#627760]">Professional Experience</h4><ol className="mt-2 divide-y divide-[#dce5d8] border-y border-[#dce5d8]">{experience.map(([role,organization,period]) => <li key={role} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5"><div><p className="text-sm font-semibold text-charcoal">{role}</p><p className="mt-0.5 text-xs leading-5 text-[#596b56]">{organization}</p></div><span className="shrink-0 text-xs font-medium text-forest">{period}</span></li>)}</ol></section>
          <section><h4 className="little-label text-[#627760]">Contact Information</h4><div className="mt-3 flex flex-wrap gap-x-7 gap-y-3 text-sm text-forest"><a className="inline-flex items-center gap-2 underline-offset-4 hover:underline" href="mailto:mercy@gct.ac.in"><Mail size={15} aria-hidden="true"/>mercy@gct.ac.in</a><a className="inline-flex items-center gap-2 underline-offset-4 hover:underline" href="tel:04222403077"><Phone size={15} aria-hidden="true"/>0422-2403077</a></div></section>
        </div>
      </motion.div>
    </Modal>}</AnimatePresence>
  </section>
}
