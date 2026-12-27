import { useId } from 'react'
import { ArrowUpRight } from 'lucide-react'

const dashboardUrl = 'https://orayah-asi-dashboard.vercel.app'
const dashboardTitle = 'ORAYAH – ASI Energy Intelligence Control Centre'

export function AsiDashboard() {
  const headingId = useId()

  return <article className="diagram-board" aria-labelledby={headingId}>
    <div className="diagram-topbar" style={{ flexWrap: 'wrap' }}>
      <div className="diagram-map-title"><h3 id={headingId}><strong>{dashboardTitle}</strong></h3></div>
      <a className="text-link" href={dashboardUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${dashboardTitle} in a new tab`}>
        Open in new tab <ArrowUpRight size={15} aria-hidden="true"/>
      </a>
    </div>
    <iframe src={dashboardUrl} title={dashboardTitle} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" style={{ display: 'block', width: '100%', height: 'clamp(320px, 76svh, 960px)', border: 0 }}/>
  </article>
}
