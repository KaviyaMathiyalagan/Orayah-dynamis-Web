import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Expand, FileImage, GraduationCap, Layers3 } from 'lucide-react'
import { usePrefersReducedMotion } from '../lib/motionPreference'
import type { TeamMember } from '../lib/teamPortfolio'

const tabs = ['Profile', 'Contribution', 'Project gallery'] as const
const materialRoot = '/images/team/project-materials/'
const sourceDrawing = `${materialRoot}orayah-architecture.png`

export function MemberPortfolio({ person }: { person: TeamMember }) {
  const id = useId(), navigation = useRef<HTMLDivElement>(null)
  const [tab,setTab] = useState(0), [fullSheet,setFullSheet] = useState(false)
  const reduced = usePrefersReducedMotion()
  function navigate(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = e.key==='ArrowRight' ? (index+1)%3 : e.key==='ArrowLeft' ? (index+2)%3 : e.key==='Home' ? 0 : e.key==='End' ? 2 : -1
    if(next<0)return
    e.preventDefault(); setTab(next); navigation.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }
  const image = fullSheet ? sourceDrawing : materialRoot+person.detailFile
  const caption = fullSheet ? 'ORAYAH – Integrated Renewable Microgrid Architecture' : person.detailCaption
  return <>
    <div ref={navigation} className="member-tabs" role="tablist" aria-label="Member portfolio sections">{tabs.map((label,i)=><button type="button" key={label} id={`${id}-tab-${i}`} role="tab" aria-selected={tab===i} aria-controls={`${id}-panel`} tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>navigate(e,i)}>{label}</button>)}</div>
    <div className="member-tab-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} tabIndex={0}>
      <AnimatePresence mode="wait" initial={false}><motion.div key={tab} initial={reduced?false:{opacity:0,x:6}} animate={{opacity:1,x:0}} exit={{opacity:reduced?1:0}} transition={{duration:reduced?0:.15}}>
        {tab===0 && <><h4 className="member-section-title"><GraduationCap size={17}/>Academic profile</h4><dl className="member-academics">
          <div><dt>Qualification</dt><dd>{person.qualification}</dd></div><div><dt>Department</dt><dd>{person.department}</dd></div>
          {person.specialization&&<div className="member-wide"><dt>Specialization</dt><dd>{person.specialization}</dd></div>}
          <div className="member-wide"><dt>Institution</dt><dd>{person.institution}</dd></div>
        </dl></>}
        {tab===1 && <><h4 className="member-section-title"><Layers3 size={16}/>Technical contribution scope</h4><p className="member-scope-intro">{person.scope}</p><dl className="member-work-items">{person.references.map((item,i)=><div key={item.title}><span aria-hidden="true">0{i+1}</span><div><dt>{item.title}</dt><dd>{item.text}</dd></div></div>)}</dl><p className="member-source-note">Scope shown in the project architecture; not a record of completed implementations or test results.</p></>}
        {tab===2 && <><h4 className="member-section-title"><FileImage size={16}/>Project documentation</h4><p className="member-scope-intro">Two views of the supplied ORAYAH architecture drawing.</p>
          <figure className="member-gallery"><a href={image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${fullSheet?'complete architecture drawing':'discipline detail'} at full resolution in a new tab`}><motion.img key={image} src={image} alt={caption} loading="lazy" decoding="async" initial={reduced?false:{opacity:.5}} animate={{opacity:1}} transition={{duration:.2}}/><span aria-hidden="true"><Expand size={12}/> Full resolution</span></a><figcaption>{caption}</figcaption></figure>
          <div className="member-gallery-views" role="group" aria-label="Drawing views"><button type="button" aria-pressed={!fullSheet} onClick={()=>setFullSheet(false)}>Discipline detail</button><button type="button" aria-pressed={fullSheet} onClick={()=>setFullSheet(true)}>Complete drawing</button></div>
          <p className="member-source-note">Shared project reference · Concept design. No individual authorship or prototype results are attributed.</p>
          <a className="member-document-link" href={sourceDrawing} target="_blank" rel="noopener noreferrer">Open original drawing <ArrowUpRight size={13}/></a>
        </>}
      </motion.div></AnimatePresence>
    </div>
  </>
}
