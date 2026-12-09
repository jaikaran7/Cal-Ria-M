'use client'
import {useState} from 'react'
import {ArrowLeft,ArrowRight,Check,RotateCcw,ShieldAlert} from 'lucide-react'
import {useCRM} from './crm'
import {estate} from './real-estate/model'
import {Dialog} from './records'

type Step={title:string;route:string;record?:string;cue:string;handoff:string}
const realSteps:Step[]=[
 {title:'Business overview',route:'dashboard',cue:'Start with the daily command centre. Point out enquiries, qualification, visits, bookings and the sales value, then show where the manager queue needs attention.',handoff:'The headline figures are calculated from this workspace’s leads, visits, inventory and sales records.'},
 {title:'Projects and inventory',route:'estate',record:'inventory',cue:'Open a project. Show the project details and inventory view, then switch between property cards, the unit table and the floor availability matrix.',handoff:'Units carry their own availability and price history. Holds and completed deals update the same stock record.'},
 {title:'Advertising lead arrives',route:'estate',record:'intake',cue:'Open a lead with Meta Lead Ads as the source. Review the campaign, ad set, UTM details, arrival time and duplicate check.',handoff:'This is a seeded demonstration record. Advertising integrations are disconnected simulations.'},
 {title:'Agent assignment',route:'estate',record:'team',cue:'Show the routing rule, agent availability, working hours and workload. Reassignment history stays attached to the lead.',handoff:'Round-robin, workload, project, location and language rules run against local sample data.'},
 {title:'First response and qualification',route:'estate',record:'intake',cue:'Open the lead conversation, review the acknowledgement and record consent or an example customer reply. Continue into qualification.',handoff:'Messages are local simulations. A response or opt-out stops inactivity follow-ups.'},
 {title:'Property recommendations',route:'estate',record:'match',cue:'Choose the qualified lead. Review match reasons and differences, shortlist an available unit, compare options and preview property sharing.',handoff:'The matching score is a transparent, configurable local calculation. Reserved and sold units are excluded.'},
 {title:'Customer shares a visit preference',route:'estate',record:'visits',cue:'Open the visit calendar. Create a customer booking link with two available slots and show how agent availability is checked.',handoff:'The separate customer page can confirm, reschedule or cancel a slot in the same browser demo.'},
 {title:'Visit confirmation and reminder',route:'estate',record:'visits',cue:'Open the confirmed visit. Show the agent, property, meeting location, directions and reminder task.',handoff:'Calendar invitations and reminders are simulated. Nothing is sent externally.'},
 {title:'Complete the site visit',route:'estate',record:'visits',cue:'Open a confirmed visit, record feedback, and mark it complete. The follow-up task is connected to the customer.',handoff:'Completion advances the customer along the shared real-estate pipeline.'},
 {title:'Prepare the property cost sheet',route:'estate',record:'match',cue:'Open the customer’s available property match and choose Create cost sheet. The unit and customer are prefilled in the quotation editor.',handoff:'Totals are deterministic. The approved price source is shown beside each line item.'},
 {title:'Owner review',route:'quotes',record:'approvals',cue:'Open the approval queue. Review the document, discount, missing information and version history before approving or requesting a change.',handoff:'A changed version returns to approval. The prototype blocks delivery until approval.'},
 {title:'Customer accepts',route:'quotes',record:'accepted',cue:'Open the customer preview and demonstrate the accept, decline and revision-request states.',handoff:'The portal response is local to the browser and is not a secured public customer link.'},
 {title:'Reserve the unit',route:'estate',record:'reservations',cue:'Create a hold from an accepted cost sheet. Show the expiry, payment entry and the unit changing to Reserved.',handoff:'The local store prevents a second active reservation for the same unit.'},
 {title:'Confirm booking and close',route:'estate',record:'reservations',cue:'Confirm the booking and close the deal. The customer, cost sheet, payment history and unit remain linked.',handoff:'This is a mock payment record. No money is collected.'},
 {title:'See the updated business',route:'estate',cue:'Return to the overview. Revisit the project inventory and dashboard to see updated lead, booking, sales and availability records.',handoff:'Use Reset demo data to restore the seeded presentation workspace before the next run.'},
]
const universalSteps:Step[]=[
 {title:'Business overview',route:'dashboard',cue:'Start at the business command centre. Review current priorities, workload and the workspace-specific measures.',handoff:'Dashboard content is derived from the selected workspace records.'},
 {title:'Shared customer record',route:'leads',cue:'Open a lead and review the single customer timeline, ownership, qualification, notes and follow-up history.',handoff:'CRM records are shared with connected quotations, calls and operations.'},
 {title:'Qualification and calling',route:'qualification',cue:'Review missing requirements and evidence. Then open Telecalling to preview a consented simulated call and disposition.',handoff:'Call transcripts and outcomes are fixtures. No call is initiated.'},
 {title:'Create a quotation',route:'quotes',record:'new',cue:'Show the text, voice, image and manual entry paths. Use an approved catalogue price and edit the shared line-item editor.',handoff:'Generated content is simulated. Financial calculations are local and deterministic.'},
 {title:'Review and approval',route:'quotes',record:'approvals',cue:'Review version changes, calculations and missing information. Approve the quote before the delivery preview.',handoff:'Approval and delivery history are mock workflow records.'},
 {title:'Customer acceptance',route:'quotes',record:'accepted',cue:'Open the customer preview. Show the available package options and simulated customer response.',handoff:'The portal is a local prototype, not a secured external link.'},
 {title:'Operations handover',route:'projects',cue:'Review the accepted quote handover. Confirm the project, responsible employee, milestones and follow-up work.',handoff:'Projects, tasks and payment reminders use shared browser state.'},
 {title:'Automation and reporting',route:'automation',cue:'Show the visual automation editor, test run and execution history, then finish in Analytics.',handoff:'Workflow execution and integrations are local simulations.'},
]
export function DemoWalkthrough({step,onStepChange,onClose,go}:{step:number;onStepChange:(step:number)=>void;onClose:()=>void;go:(route:string,record?:string)=>void}){
 const state=useCRM(),current=state.workspaces.find(w=>w.id===state.workspaceId)
 const realEstate=current?.industry==='real',data=current?state.db[current.id]:undefined
 const demoEstate=realEstate&&data?estate(data):undefined
 const metaLead=data?.leads.find(l=>l.source==='Meta Ads')
 const qualifiedLead=data?.leads.find(l=>demoEstate?.requirements[l.id]&&l.custom['preferred-locality']==='Kokapet'&&!['Lost','On Hold'].includes(l.stage))??data?.leads.find(l=>demoEstate?.requirements[l.id])
 const completedVisit=demoEstate?.visits.find(v=>v.status==='Completed')
 const availableUnit=demoEstate?.units.find(u=>u.status==='Available')
 const steps=realEstate?realSteps.map((s,i)=>{
  if((i===2||i===4)&&metaLead)return {...s,record:'intake~'+metaLead.id}
  if(i===5&&qualifiedLead)return {...s,record:'match~'+qualifiedLead.id}
  if(i===6&&qualifiedLead&&availableUnit)return {...s,record:`visits~new:${qualifiedLead.id}:${availableUnit.id}`}
  if(i===7&&demoEstate?.visits[0])return {...s,record:'visits~'+demoEstate.visits[0].id}
  if(i===8&&completedVisit)return {...s,record:'visits~'+completedVisit.id}
  if(i===9&&completedVisit)return {...s,record:'match~'+completedVisit.leadId}
  if(i===12){const reservation=demoEstate?.reservations.find(r=>['Reserved','Booked'].includes(r.status));if(reservation)return {...s,record:'reservations~'+reservation.id}}
  if(i===13){const reservation=demoEstate?.reservations.find(r=>['Reserved','Booked'].includes(r.status));if(reservation)return {...s,record:'reservations~'+reservation.id}}
  return s
 }):universalSteps
 const active=Math.max(0,Math.min(step,steps.length-1)),item=steps[active]
 const [confirmReset,setConfirmReset]=useState(false)
 const canReset=['Owner','Admin','Super Admin'].includes(state.role)
 const openReal=()=>{
  const workspace=state.workspaces.find(w=>w.industry==='real')
  if(!workspace)return
  state.switchWorkspace(workspace.id)
  state.notify('Real estate demonstration opened');onStepChange(0);go('dashboard');setConfirmReset(false)
 }
 const openUniversal=()=>{
  const workspace=state.workspaces.find(w=>w.industry==='general')
  if(!workspace)return
  state.switchWorkspace(workspace.id);state.notify('Universal product demonstration opened');onStepChange(0);go('dashboard');setConfirmReset(false)
 }
 const resetReal=()=>{
  const workspace=state.workspaces.find(w=>w.industry==='real')
  if(!workspace||!canReset)return
  state.switchWorkspace(workspace.id);state.resetWorkspace()
  state.notify('Real estate demonstration is ready');onStepChange(0);go('dashboard');setConfirmReset(false)
 }
 const advance=(next:number)=>onStepChange(Math.max(0,Math.min(steps.length-1,next)))
 return <Dialog title="Product walkthrough" onClose={onClose} size="xl"><div className="demo-walkthrough">
  <div className="demo-intro"><span className="demo-kicker">CAL-RIA-M · {realEstate?'REAL ESTATE DEMO':'UNIVERSAL PRODUCT DEMO'}</span><h2>{realEstate?'From first enquiry to a booked property':'One workspace for customer work and delivery'}</h2><p>{realEstate?'Follow one connected property-sales journey using fictional Hyderabad businesses and local demonstration data.':'A short introduction to the shared CRM, quotation and operations workflow.'}</p><button className="demo-mode-switch" onClick={realEstate?openUniversal:openReal}>{realEstate?'Switch to short universal demo':'Switch to 15-step real estate journey'} <ArrowRight size={13}/></button></div>
  <div className="demo-progress"><div><span>Step {active+1} of {steps.length}</span><span>{Math.round((active+1)/steps.length*100)}%</span></div><progress max={steps.length} value={active+1}/></div>
  <div className="demo-current"><div className="demo-step-number">{String(active+1).padStart(2,'0')}</div><div><span className="demo-kicker">CURRENT STOP</span><h3>{item.title}</h3><p>{item.cue}</p><small>{item.handoff}</small></div></div>
  <ol className="demo-outline" aria-label="Walkthrough steps">{steps.map((s,i)=><li key={s.title} aria-current={active===i?'step':undefined} className={i<active?'complete':''}><button onClick={()=>{advance(i);go(s.route,s.record)}}><span>{i<active?<Check size={12}/>:String(i+1).padStart(2,'0')}</span>{s.title}</button></li>)}</ol>
  {confirmReset?<div className="demo-reset-confirm" role="alert"><ShieldAlert size={17}/><span><strong>Reset the real estate workspace?</strong><small>This restores its original fictional leads, visits and inventory.</small></span><button className="button" onClick={()=>setConfirmReset(false)}>Cancel</button><button className="button primary" onClick={resetReal}>Reset demo</button></div>:null}
  <footer className="demo-footer"><button className="button" onClick={()=>{onStepChange(0);go('dashboard')}}><RotateCcw size={14}/> Start again</button>{realEstate?<button className="button" disabled={!canReset} title={!canReset?'Switch to Owner or Admin to reset demo data':undefined} onClick={()=>setConfirmReset(true)}>Reset demo data</button>:<button className="button" onClick={openReal}>Open real estate demo</button>}<span className="demo-footer-spacer"/><button className="button" disabled={active===0} onClick={()=>{advance(active-1);const s=steps[active-1];go(s.route,s.record)}}><ArrowLeft size={14}/> Previous</button><button className="button primary" onClick={()=>{if(active===steps.length-1){onStepChange(0);go('dashboard')}else{advance(active+1);const s=steps[active+1];go(s.route,s.record)}}}>{active===steps.length-1?'Finish':'Next step'} <ArrowRight size={14}/></button></footer>
 </div></Dialog>
}
