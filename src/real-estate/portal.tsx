'use client'
import {useEffect,useState} from 'react'
import {CalendarDays,MapPin} from 'lucide-react'
import {useCRM} from '../crm'
import {Feedback,useFeedback} from '../business/ui'
import {findVisit,slotAvailable,visitResponse} from './model'

export function VisitPortal({token}:{token:string}){
 const [ready,setReady]=useState(false),[slot,setSlot]=useState(''),[cancel,setCancel]=useState(false)
 useCRM(s=>s.db)
 const feedback=useFeedback()
 useEffect(()=>{void Promise.resolve(useCRM.persist.rehydrate()).finally(()=>setReady(true))},[])
 const result=ready?findVisit(token):undefined
 if(!result)return <main className="customer-portal"><section className="panel portal-notice"><h1>{ready?'Visit link unavailable':'Loading site visit…'}</h1><p>Demo booking links are available in the same browser workspace.</p></section></main>
 const {workspace,e,visit}=result,unit=e.units.find(u=>u.id===visit.unitId),project=e.projects.find(p=>p.id===unit?.projectId)
 const available=visit.slots.filter(s=>slotAvailable(e,visit.agent,s,visit.id)),active=['Link ready','Confirmed'].includes(visit.status)
 const time=(value:string)=>new Intl.DateTimeFormat('en-IN',{dateStyle:'full',timeStyle:'short'}).format(new Date(value))
 return <main className="customer-portal"><header className="portal-brand"><span className="brand-mark"><CalendarDays size={18}/></span><div><strong>{workspace.org}</strong><small>Local site visit demo</small></div></header>
 <div className="portal-intro"><h1>{project?.name??'Property site visit'}</h1><p>{unit?.name} · Hosted by {visit.agent}</p><span className="badge">{visit.status}</span></div>
 <section className="panel portal-response"><strong>Meeting location</strong><span>{visit.location}</span><a className="text-link" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(project?.coordinates||visit.location)} rel="noreferrer" target="_blank"><MapPin size={15}/> Directions</a>
 {visit.slot&&<p>Selected appointment · {time(visit.slot)}</p>}
 {active&&!!available.length&&<form className="business-form" onSubmit={e=>{e.preventDefault();void feedback.run(()=>{visitResponse(token,slot);setSlot('')})}}><label>Available visit slots<select value={slot} onChange={x=>setSlot(x.target.value)} required><option value="">Choose an available time</option>{available.map(s=><option value={s} key={s}>{time(s)}</option>)}</select></label><button className="button primary" disabled={feedback.busy||!slot}>{visit.status==='Confirmed'?'Confirm reschedule':'Confirm site visit'}</button></form>}
 {active&&!available.length&&<p className="muted">No offered slots are available. Request a new booking link from your agent.</p>}
 {visit.status==='Confirmed'&&(cancel?<div className="page-actions"><button className="button danger" onClick={()=>void feedback.run(()=>visitResponse(token,''))}>Confirm cancellation</button><button className="button" onClick={()=>setCancel(false)}>Keep visit</button></div>:<button className="button" onClick={()=>setCancel(true)}>Cancel visit</button>)}
 <Feedback {...feedback}/></section></main>
}
