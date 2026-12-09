'use client'
import {useId,useState} from 'react'
import {ArrowDownRight,ArrowRight,ArrowUpRight,CalendarDays,ChartNoAxesCombined,CircleDollarSign,Clock3,FileText,ListTodo,MessageSquareText,Phone,Ellipsis,Filter,GitBranch,Plus,Settings2,Users} from 'lucide-react'
import {Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts'
import {dateLabel,money,owners,templates,useCRM} from './crm'
import {business,calculate,current,taskSeed} from './business/model'
import {day,seedOperations,type OpsData} from './operations-data'
export function Avatar({name,index=0}:{name:string;index?:number}) {return <span className={`avatar tint-${index%5}`}>{name.split(/\s+/).map(part=>part[0]).slice(0,2).join('').toUpperCase()}</span>}
export function InboxDot({index=0}:{index?:number}){return <span className={`dot dot-${index%5}`}/>}
export function Dashboard({go,openLead,create,onAI}:{go:(page:string,id?:string)=>void;openLead:(id:string)=>void;create:()=>void;onAI:()=>void}) {
 const {workspaceId,workspaces,db,role}=useCRM()
 const workspace=workspaces.find(w=>w.id===workspaceId)!
 const t=templates[workspace.industry],d=db[workspaceId]
 const [period,setPeriod]=useState(30),[owner,setOwner]=useState(''),[metric,setMetric]=useState('Leads')
 const chartFill=useId().replaceAll(':','')
 const cutoff=Date.now()-period*86400000
 const records=d.leads.filter(l=>new Date(l.created).getTime()>=cutoff&&(!owner||l.owner===owner))
 const last=d.stages.at(-1),won=records.filter(l=>l.stage===last),active=records.filter(l=>l.stage!==last)
 const sum=(items:typeof records)=>items.reduce((v,l)=>v+l.value,0)
 const prior=d.leads.filter(l=>{const ts=+new Date(l.created);return ts<cutoff&&ts>=cutoff-period*86400000&&(!owner||owner===l.owner)})
 const delta=records.length-prior.length
 const cards=[
  {icon:Users,label:t.metrics[0],value:String(records.length),hint:`${delta>=0?'+':''}${delta} vs previous period`,good:delta>=0},
  {icon:GitBranch,label:t.metrics[1],value:money(sum(active)),hint:`${active.length} open opportunities`,good:true},
  {icon:CircleDollarSign,label:'Revenue won',value:money(sum(won)),hint:`${won.length} closed opportunities`,good:true},
  {icon:ChartNoAxesCombined,label:'Conversion rate',value:`${records.length?Math.round(won.length/records.length*100):0}%`,hint:`${won.length} of ${records.length} closed`,good:true},
 ]
 const widgetNames=['Leads','Pipeline','Revenue','Conversion']
 const widgets=(d.extra.settings as {widgets?:string[]}|undefined)?.widgets
 const show=(key:string)=>!widgets||widgets.includes(key)
 const series=Array.from({length:7},(_,i)=>{
   const start=cutoff+i*period*86400000/7,end=cutoff+(i+1)*period*86400000/7
   const group=records.filter(l=>{const time=+new Date(l.created);return time>=start&&time<end})
   return {date:new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short'}).format(start),count:group.length,qualified:group.filter(l=>d.stages.indexOf(l.stage)>=2).length,value:sum(group)}
 })
 const ops=d.extra.ops as OpsData|undefined
 const seeded=seedOperations(d.leads,owners,workspace.industry)
 const upcoming=(ops?.tasks??seeded.tasks).filter(task=>task.status==='Open'&&task.date>=day()&&(!owner||task.owner===owner)).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4)
 const marketing=(ops?.marketing??seeded.marketing).filter(c=>+new Date(c.date)>=cutoff)
 const spend=marketing.reduce((total,c)=>total+Number(c.amount||0),0)
 const campaignLeads=marketing.reduce((total,c)=>total+Number(c.leads||0),0)
 const live=business(d,workspace),tasks=taskSeed(d,workspace).filter(task=>!owner||task.owner===owner)
 const quotationRows=live.quotes.filter(q=>+new Date(q.created)>=cutoff&&(!owner||d.leads.find(l=>l.id===current(q).draft.leadId)?.owner===owner))
 const approvals=quotationRows.filter(q=>q.state==='Pending approval'),accepted=quotationRows.filter(q=>q.state==='Accepted')
 const quotesValue=(rows:typeof quotationRows)=>rows.reduce((n,q)=>{const draft=current(q).draft;return n+calculate(draft,draft.packages.find(p=>p.id===q.responsePackage)??draft.packages[0]).total},0)
 const qualified=live.qualifications.filter(q=>q.status==='Qualified'&&records.some(l=>l.id===q.leadId))
 const callRows=live.calls.filter(c=>+new Date(c.date)>=cutoff&&(!owner||d.leads.find(l=>l.id===c.leadId)?.owner===owner))
 const schedule=tasks.filter(task=>task.date===day()&&task.status!=='Done'&&task.kind==='Appointment')
 const overdue=tasks.filter(task=>task.date<day()&&task.status!=='Done')
 const appointments=tasks.filter(task=>task.date>=day()&&task.status!=='Done'&&task.kind==='Appointment')
 const reminders=tasks.filter(task=>task.status!=='Done'&&/payment/i.test(task.title))
 const workMetrics:[string,string|number,string,string?][]=[
  ['New leads',records.length,'leads'],['Qualified leads',qualified.length,'qualification','qualified'],['Active opportunities',active.length,'deals'],
  ['Pending quotations',approvals.length,'quotes','approvals'],['Quotation value',money(quotesValue(quotationRows)),'quotes','all'],['Accepted quotation value',money(quotesValue(accepted)),'quotes','accepted'],
  ['Upcoming appointments',appointments.length,'calendar'],['Overdue tasks',overdue.length,'tasks','overdue']
 ]
 const priority=[...active].sort((a,b)=>b.intent-a.intent).slice(0,3)
 return <div className="dashboard">
  <div className="page-heading dashboard-heading"><div><div className="dashboard-date">{new Intl.DateTimeFormat('en-IN',{weekday:'long',day:'numeric',month:'long'}).format(new Date())}</div><h1>Overview</h1><p>{workspace.name} · {t.name} · Daily business command centre</p></div><div className="page-actions"><button className="button" onClick={()=>go('settings')}><Settings2 size={15}/> Customize</button><button className="button primary" disabled={role==='Viewer'} onClick={create}><Plus size={17}/> New {t.lead.toLowerCase()}</button></div></div>
  <div className="business-quick-actions">
   {d.modules.includes('quotes')&&<button className="button primary" disabled={role==='Viewer'} onClick={()=>go('quotes','new')}><FileText size={15}/> Create quotation</button>}
   {d.modules.includes('tasks')&&<button className="button" disabled={role==='Viewer'} onClick={()=>go('tasks','new')}><ListTodo size={15}/> Create task</button>}
   {d.modules.includes('calendar')&&<button className="button" disabled={role==='Viewer'} onClick={()=>go('calendar','new')}><CalendarDays size={15}/> Schedule appointment</button>}
   {d.modules.includes('voice')&&<button className="button" onClick={()=>go('telecalling')}><Phone size={15}/> Start simulated calling</button>}
   <button className="button" onClick={onAI}><MessageSquareText size={15}/> Ask assistant</button>
  </div>
  <div className="dashboard-filters"><label className="filter-control"><CalendarDays size={15}/><select aria-label="Date range" value={period} onChange={e=>setPeriod(+e.target.value)}><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option><option value={90}>Last 90 days</option></select></label><label className="filter-control"><Filter size={14}/><select aria-label="Team filter" value={owner} onChange={e=>setOwner(e.target.value)}><option value="">All team members</option>{owners.map(o=><option key={o}>{o}</option>)}</select></label><span className="live-label"><InboxDot/> Demo workspace</span></div>
  <div className="dashboard-grid dashboard-hero">
    <section className="panel performance">
     <div className="section-heading"><div><h2>Sales performance</h2><p>New and qualified records over time</p></div><select aria-label="Chart metric" value={metric} onChange={e=>setMetric(e.target.value)}><option>Leads</option><option>Value</option></select></div>
     <div className="sales-composition"><div className="chart-summary">{show('Pipeline')&&<><span>{t.metrics[1]}</span><strong>{money(sum(active))}</strong><small><ArrowUpRight size={14}/> {active.length} open opportunities</small></>}<div className="legend"><span><InboxDot/>{metric==='Leads'?'New records':'Pipeline value'}</span>{metric==='Leads'&&<span><InboxDot index={2}/>Qualified</span>}</div></div><div className="chart-frame"><ResponsiveContainer width="100%" height="100%"><AreaChart data={series} margin={{top:10,right:12,left:-18,bottom:0}}><defs><linearGradient id={chartFill} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={0.18}/><stop offset="100%" stopColor="var(--accent)" stopOpacity={0.015}/></linearGradient></defs><CartesianGrid stroke="var(--border)" vertical={false} strokeDasharray="2 5"/><XAxis dataKey="date" tick={{fill:'var(--muted)',fontSize:11}} tickLine={false} axisLine={false} dy={8}/><YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{fill:'var(--muted)',fontSize:11}} tickFormatter={v=>v>=1000?`${Math.round(v/1000)}k`:String(v)}/><Tooltip contentStyle={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,boxShadow:'var(--popover-shadow)',fontSize:12,color:'var(--text)'}} formatter={v=>metric==='Value'?money(Number(v??0)):v}/>{metric==='Leads'?<><Area isAnimationActive={false} type="monotone" dataKey="count" name="New records" stroke="var(--accent)" strokeWidth={2} fill={`url(#${chartFill})`}/><Area isAnimationActive={false} type="monotone" dataKey="qualified" name="Qualified" stroke="var(--chart-compare)" strokeWidth={2} fill="transparent"/></>:<Area isAnimationActive={false} type="monotone" dataKey="value" name="Pipeline value" stroke="var(--accent)" strokeWidth={2} fill={`url(#${chartFill})`}/>}</AreaChart></ResponsiveContainer></div>
     </div>
    </section>
    {widgetNames.some(show)&&<section className="panel metric-stack" aria-label="Key metrics">
     <div className="section-heading"><div><h2>Key metrics</h2><p>Workspace totals for this period</p></div></div>
     <div className="metric-stack-body">{cards.map(({icon:Icon,label,value,hint,good},i)=>show(widgetNames[i])&&<article className={`metric metric-tone-${i}`} key={label}><div className="metric-label"><span className="metric-icon"><Icon size={16}/></span><span><span>{label}</span><small>{hint}</small></span></div><strong>{value}{i===0&&(good?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>)}</strong></article>)}</div>
    </section>}
  </div>
  <div className="business-dashboard-grid">
   <section className="panel business-section"><div className="section-heading"><div><h2>Work to review</h2><p>Pipeline, quotation and delivery activity</p></div></div><div className="dashboard-tile-grid">{workMetrics.filter(([, ,page])=>page==='qualification'||d.modules.includes(page)).map(([label,value,page,id])=><button key={label} onClick={()=>go(page,id)}><span>{label}</span><strong>{value}</strong><ArrowRight size={14}/></button>)}</div></section>
   <section className="panel business-section daily-brief"><div className="section-heading"><div><h2>Daily briefing</h2><p>Simulated summary from current workspace records</p></div><span className="badge">Workspace evidence</span></div><div className="business-section-body"><p><strong>{approvals.length} approvals</strong>, <strong>{overdue.length} overdue tasks</strong> and <strong>{schedule.length} appointments today</strong>.</p><p className="muted">{callRows.length} simulated calls and {qualified.length} qualified leads in the selected period.</p><div className="page-actions"><button className="button" onClick={()=>go('projects')}>Open operations</button><button className="button" onClick={onAI}>Ask about this briefing</button></div></div></section>
   {d.modules.includes('quotes')&&<section className="panel business-section"><div className="section-heading"><div><h2>Quotation conversion</h2><p>Workflow totals for the selected period</p></div><button className="button" onClick={()=>go('quotes','approvals')}>Pending approvals</button></div><div className="business-section-body business-metric-stack">{(['Draft','Pending approval','Approved','Sent','Accepted'] as const).map((status,i)=>{const count=quotationRows.filter(q=>q.state===status).length;return <button key={status} onClick={()=>go('quotes',['drafts','approvals','approved','sent','accepted'][i])}><span>{status}</span><progress max={Math.max(1,quotationRows.length)} value={count}/><strong>{count}</strong></button>})}</div></section>}
   <section className="panel business-section"><div className="section-heading"><div><h2>Today’s schedule</h2><p>Appointments and payment reminders</p></div><button className="button" onClick={()=>go('calendar')}>Calendar <ArrowRight size={14}/></button></div><div className="business-section-body">{[...schedule,...reminders].slice(0,5).map(task=><div className="business-list-row" key={task.id}><div><strong>{task.title}</strong><small>{task.owner} · {task.date}</small></div></div>)}{!schedule.length&&!reminders.length&&<p className="muted">No outstanding appointments or payment reminders today.</p>}</div></section>
  </div>
  <div className="dashboard-grid dashboard-middle">
    {show('Pipeline')&&<section className="panel pipeline-summary"><div className="section-heading"><div><h2>Pipeline breakdown</h2><p>Records by current stage</p></div><button className="icon-button" aria-label="Open pipeline" onClick={()=>go('deals')}><Ellipsis size={19}/></button></div><div className="pipeline-bars">{d.stages.map((stage,i)=>{const count=records.filter(l=>l.stage===stage).length;return <div key={stage}><div className="bar-label"><span><InboxDot index={i}/>{stage}</span><strong>{count}</strong></div><div className="bar-track"><div className={`bar-fill dot-${i%5}`} style={{width:`${records.length?count/records.length*100:0}%`}}/></div></div>})}</div><button className="text-link panel-link" onClick={()=>go('deals')}>View pipeline <ArrowRight size={15}/></button></section>}
   {show('Activities')&&<section className="panel"><div className="section-heading"><div><h2>Recent {t.lead.toLowerCase()} activity</h2><p>Latest records added to this workspace</p></div><button className="button" onClick={()=>go('leads')}>View all <ArrowRight size={14}/></button></div><div className="table-wrap"><table className="dashboard-table"><thead><tr><th>Name</th><th>Stage</th><th>Source</th><th>Added</th></tr></thead><tbody>{records.slice(0,4).map((l,i)=><tr key={l.id}><td><button className="record-name" onClick={()=>openLead(l.id)}><Avatar name={l.name} index={i}/><span><strong>{l.name}</strong><small>{l.company}</small></span></button></td><td><span className="badge"><InboxDot index={d.stages.indexOf(l.stage)}/>{l.stage}</span></td><td>{l.source}</td><td>{dateLabel(l.created)}</td></tr>)}</tbody></table>{!records.length&&<p className="empty-state">No records in this date range.</p>}</div></section>}
  </div>
  <div className="dashboard-grid dashboard-bottom">
   {show('Recommendations')&&<section className="panel"><div className="section-heading"><div><h2>Follow-up priorities</h2><p>Open records ranked by buying intent</p></div><span className="metric-icon"><Clock3 size={16}/></span></div><div className="priority-list">{priority.map((l,i)=><button key={l.id} onClick={()=>openLead(l.id)}><Avatar name={l.name} index={i+1}/><span><strong>{l.name}</strong><small>{l.stage} · {l.owner}</small></span><span className="badge high">{l.intent} intent</span></button>)}{!priority.length&&<p className="empty-state">No open records in this date range.</p>}</div><button className="text-link panel-link" onClick={()=>go('intelligence')}>Open lead intelligence <ArrowRight size={15}/></button></section>}
   {show('Activities')&&d.modules.includes('tasks')&&<section className="panel"><div className="section-heading"><div><h2>Upcoming activities</h2><p>Scheduled follow-ups and appointments</p></div><button className="button" onClick={()=>go('tasks')}>Open tasks <ArrowRight size={14}/></button></div><div className="table-wrap"><table className="dashboard-table"><thead><tr><th>Activity</th><th>Owner</th><th>Due date</th></tr></thead><tbody>{upcoming.map(task=><tr key={task.id}><td>{task.title}</td><td>{task.owner}</td><td>{dateLabel(task.date+'T12:00:00')}</td></tr>)}</tbody></table>{!upcoming.length&&<p className="empty-state">No upcoming activities.</p>}</div></section>}
   <section className="panel"><div className="section-heading"><div><h2>Team performance</h2><p>Record volume and closed value by owner</p></div></div><div className="table-wrap"><table className="dashboard-table"><thead><tr><th>Owner</th><th>Records</th><th>Closed value</th></tr></thead><tbody>{owners.filter(o=>!owner||owner===o).map(o=><tr key={o}><td>{o}</td><td>{records.filter(l=>l.owner===o).length}</td><td>{money(sum(won.filter(l=>l.owner===o)))}</td></tr>)}</tbody></table></div></section>
   {d.modules.includes('marketing')&&<section className="panel"><div className="section-heading"><div><h2>Marketing performance</h2><p>{marketing.length} campaigns in this period</p></div><button className="button" onClick={()=>go('marketing')}>View campaigns <ArrowRight size={14}/></button></div><div className="marketing-overview"><span><strong>{campaignLeads}</strong>Attributed leads</span><span><strong>{money(spend)}</strong>Spend</span><span><strong>{campaignLeads?money(spend/campaignLeads):'—'}</strong>Cost per lead</span></div></section>}
  </div>
 </div>
}
