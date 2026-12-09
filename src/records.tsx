'use client'
import {useEffect,useMemo,useRef,useState,type ReactNode} from 'react'
import {useForm} from 'react-hook-form'
import {getCoreRowModel,getSortedRowModel,useReactTable,type ColumnDef,type SortingState} from '@tanstack/react-table'
import {ArrowDown,ArrowLeft,ArrowRight,ArrowUp,CalendarClock,Check,Columns3,Download,Filter,GitBranch,LayoutList,Plus,Search,Table2,Trash2,Upload,X} from 'lucide-react'
import {dateLabel,downloadCsv,leadInput,type Lead,type LeadInput,mockCRM,money,plural,owners,sources,templates,uid,useCRM,visibleFields} from './crm'
import {business,current} from './business/model'
import {navigate} from './business/ui'
import {Avatar,InboxDot} from './dashboard'
import {seedOperations,type OpsData} from './operations-data'

function useData(){
 const state=useCRM(), workspace=state.workspaces.find(w=>w.id===state.workspaceId)!
 return {...state,workspace,t:templates[workspace.industry],d:state.db[state.workspaceId],scope:{workspaceId:workspace.id,organisationId:workspace.org}}
}
export function Dialog({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}) {
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
   const el=ref.current
   el?.showModal()
   return ()=>el?.close()
 },[])
 return <dialog ref={ref} className="dialog" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-label={title}><div><header className="dialog-head"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={18}/></button></header>{children}</div></dialog>
}
export function LeadEditor({record,onClose,onSave}:{record?:Lead;onClose:()=>void;onSave:(id:string)=>void}) {
 const {d,t,scope,notify}=useData()
 const {register,handleSubmit}=useForm<LeadInput>({defaultValues:record??{stage:d.stages[0],owner:owners[0],source:sources[0],value:0}})
 const [custom,setCustom]=useState(record?.custom??{}),[tags,setTags]=useState(record?.tags.join(', ')??''),[error,setError]=useState(''),[duplicateConfirmed,setDuplicateConfirmed]=useState(false)
 const submit=handleSubmit(async input=>{
   const parsed=leadInput.safeParse(input)
   if(!parsed.success){setError(parsed.error.issues[0].message);return}
   const v=parsed.data
   const duplicate=d.leads.find(l=>l.id!==record?.id&&((v.email&&l.email.toLowerCase()===v.email.toLowerCase())||(v.phone&&l.phone.replace(/\D/g,'')===v.phone.replace(/\D/g,''))))
   if(duplicate&&!duplicateConfirmed){setError(`Possible duplicate of ${duplicate.name}. Review the details and submit again to confirm.`);setDuplicateConfirmed(true);return}
   const time=new Date().toISOString()
   const saved={...{id:uid(),intent:50,risk:0,verified:false,created:time},...record,...v,custom,tags:tags.split(',').map(s=>s.trim()).filter(Boolean),activity:[{id:uid(),text:record?'Updated record':'Created record',date:time},...(record?.activity??[])]}
   try{await mockCRM.save(scope,saved);notify(`${t.lead} ${record?'updated':'created'}`);onSave(saved.id)}catch{setError('The record could not be saved. Try again.')}
 })
 return <Dialog title={`${record?'Edit':'New'} ${t.lead.toLowerCase()}`} onClose={onClose}><form onSubmit={submit} onChange={()=>setDuplicateConfirmed(false)} className="dialog-form"><div className="form-grid">
   <label>Name<input required {...register('name')}/></label><label>Company<input {...register('company')}/></label>
   <label>Email<input type="email" {...register('email')}/></label><label>Phone<input type="tel" {...register('phone')}/></label>
   <label>Stage<select {...register('stage')}>{d.stages.map(s=><option key={s}>{s}</option>)}</select></label><label>Owner<select {...register('owner')}>{owners.map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Source<select {...register('source')}>{sources.map(x=><option key={x}>{x}</option>)}</select></label><label>Value (INR)<input type="number" min="0" required {...register('value',{valueAsNumber:true})}/></label>
   {visibleFields(d).map(f=><label key={f.id}>{f.label}{f.type==='select'?<select required={f.required} value={custom[f.id]??''} onChange={e=>setCustom({...custom,[f.id]:e.target.value})}><option value="">Select an option</option>{f.options?.map(o=><option key={o}>{o}</option>)}</select>:<input required={f.required} type={f.type} value={custom[f.id]??''} onChange={e=>setCustom({...custom,[f.id]:e.target.value})}/>}</label>)}
   <label>Tags<input value={tags} onChange={e=>setTags(e.target.value)} placeholder="Separate tags with commas"/></label></div>
   {error&&<p role="alert" className="form-error">{error}</p>}<footer className="dialog-actions"><button type="button" className="button" onClick={onClose}>Cancel</button><button className="button primary" type="submit">{record?'Save changes':'Create record'}</button></footer>
 </form></Dialog>
}
const columns=['Company','Stage','Owner','Source','Value','Intent','Verification'] as const
type Column=typeof columns[number]
type Filters={query:string;stage:string;owner:string;source:string;verification:string}
type SavedView={name:string;filters:Filters}
const defaultFilters={query:'',stage:'',owner:'',source:'',verification:''}
const sortColumns:ColumnDef<Lead>[]=(['name','company','stage','owner','source','value','intent','verified','created'] as const).map(accessorKey=>({accessorKey}))
function parseCsv(raw:string) {
 const rows:string[][]=[]
 let row:string[]=[], cell='', quoted=false
 for(let i=0;i<raw.length;i++){
  const c=raw[i]
  if(c==='"'){if(quoted&&raw[i+1]==='"'){cell+='"';i++}else quoted=!quoted}
  else if(!quoted&&(c===','||c==='\n'||c==='\r')){
    row.push(cell);cell=''
    if(c!==','){if(c==='\r'&&raw[i+1]==='\n')i++;rows.push(row);row=[]}
  }else cell+=c
 }
 if(quoted)throw new Error('Close all quoted values before importing.')
 if(row.length||cell)rows.push([...row,cell])
 return rows.filter(r=>r.some(Boolean))
}
export function Records({deals,openLead,create}:{deals:boolean;openLead:(id:string)=>void;create:()=>void}) {
 const {d,t,scope,role,patch,notify}=useData()
 const [view,setView]=useState(deals?'Board':'Table'),[filters,setFilters]=useState(defaultFilters),[showFilters,setShowFilters]=useState(false),[showCols,setShowCols]=useState(false),[visible,setVisible]=useState<Column[]>([...columns]),[sorting,setSorting]=useState<SortingState>([{id:'created',desc:true}]),[page,setPage]=useState(0),[selected,setSelected]=useState<string[]>([]),[dialog,setDialog]=useState(''),[viewName,setViewName]=useState(''),[importRows,setImportRows]=useState<string[][]>([]),[importError,setImportError]=useState(''),[over,setOver]=useState('')
 const quickViews=(d.extra.leadViews as SavedView[]|undefined)??[]
 const matching=useMemo(()=>d.leads.filter(l=>(!filters.stage||l.stage===filters.stage)&&(!filters.owner||l.owner===filters.owner)&&(!filters.source||l.source===filters.source)&&(!filters.verification||l.verified===(filters.verification==='verified'))&&[l.name,l.company,l.email,l.phone,...l.tags].join(' ').toLowerCase().includes(filters.query.toLowerCase())),[d.leads,filters])
 // TanStack Table supplies the same ordered rows to the table, board and list.
 const table=useReactTable({data:matching,columns:sortColumns,state:{sorting},autoResetAll:false,getCoreRowModel:getCoreRowModel(),getSortedRowModel:getSortedRowModel()})
 const filtered=table.getRowModel().rows.map(row=>row.original)
 const sort=sorting[0]
 const limit=10,pageCount=Math.max(1,Math.ceil(filtered.length/limit)),currentPage=Math.min(page,pageCount-1),shown=filtered.slice(currentPage*limit,(currentPage+1)*limit)
 const setFilter=(key:keyof Filters,value:string)=>{setFilters(f=>({...f,[key]:value}));setPage(0);setSelected([])}
 const sortBy=(key:keyof Lead)=>setSorting([{id:key,desc:sort.id===key?!sort.desc:false}])
 const switchView=(v:string)=>{setView(v);setSelected([])}
 const move=(ids:string[],key:'stage'|'owner',value:string)=>{
   if(role==='Viewer'||!value||!ids.length)return
   patch(prev=>({...prev,leads:prev.leads.map(l=>ids.includes(l.id)&&l[key]!==value?{...l,[key]:value,activity:[{id:uid(),text:`${key==='stage'?'Moved to':'Assigned to'} ${value}`,date:new Date().toISOString()},...l.activity]}:l)}))
   notify(`${ids.length} record${ids.length===1?'':'s'} updated`)
 }
 const colKey:Record<Column,keyof Lead>={Company:'company',Stage:'stage',Owner:'owner',Source:'source',Value:'value',Intent:'intent',Verification:'verified'}
 const csv=()=>downloadCsv('crm-records.csv',[['Name','Company','Email','Phone','Stage','Owner','Source','Value'],...filtered.filter(l=>!selected.length||selected.includes(l.id)).map(l=>[l.name,l.company,l.email,l.phone,l.stage,l.owner,l.source,l.value])])
 const readImport=async(file?:File)=>{
   setImportRows([]);setImportError('')
   if(!file)return
   try{
     const [header,...rows]=parseCsv((await file.text()).replace(/^\uFEFF/,''))
     if(!header||!rows.length)throw new Error('Provide a CSV with a header and at least one data row.')
     const indexes=['name','company','email','phone'].map(key=>header.findIndex(x=>x.trim().toLowerCase()===key))
     if(indexes[0]===-1)throw new Error('The CSV needs a Name column.')
     setImportRows(rows.map(r=>indexes.map(i=>r[i]?.trim()??'')).filter(r=>r[0]).slice(0,500))
   }catch(e){setImportError(e instanceof Error?e.message:'Could not read CSV.')}
 }
 const importRecords=()=>{
   if(!importRows.length)return
   const now=new Date().toISOString()
   const seen=new Set(d.leads.map(l=>l.email.toLowerCase()).filter(Boolean))
   const rows:Lead[]=[]
   for(const [name,company,email,phone] of importRows){
     if(email&&seen.has(email.toLowerCase()))continue
     if(email)seen.add(email.toLowerCase())
     rows.push({id:uid(),name,company,email,phone,owner:owners[0],source:'CSV import',stage:d.stages[0],intent:50,risk:0,value:0,verified:false,custom:{},tags:[],created:now,activity:[{id:uid(),text:'Imported via CSV',date:now}]})
   }
   patch(prev=>({...prev,leads:[...rows,...prev.leads]}));setDialog('');notify(`Imported ${rows.length} records · ${importRows.length-rows.length} duplicate emails skipped`)
 }
 const renderValue=(l:Lead,c:Column)=>{
   if(c==='Stage')return <span className="badge"><InboxDot index={d.stages.indexOf(l.stage)}/>{l.stage}</span>
   if(c==='Value')return money(l.value)
   if(c==='Verification')return <span className={`badge ${l.verified?'high':''}`}>{l.verified?<Check size={12}/>:null}{l.verified?'Verified':'Unverified'}</span>
   if(c==='Intent')return `${l.intent}/100`
   return String(l[colKey[c]]||'—')
 }
 const toggleOne=(id:string)=>setSelected(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])
 const allShown=shown.length>0&&shown.every(l=>selected.includes(l.id))
 return <>
   <div className="page-heading"><div><h1>{deals?`${t.deal} pipeline`:plural(t.lead)}</h1><p>{deals?'Manage stages and track opportunity value.':'Manage prospects, ownership and qualification in one place.'}</p></div><div className="page-actions"><button className="button" onClick={csv}><Download size={15}/> Export</button><button className="button" disabled={role==='Viewer'} onClick={()=>{setImportRows([]);setImportError('');setDialog('import')}}><Upload size={15}/> Import</button><button className="button primary" disabled={role==='Viewer'} onClick={create}><Plus size={16}/> New {t.lead.toLowerCase()}</button></div></div>
   {deals&&<div className="deal-summary panel"><span><strong>{money(filtered.reduce((n,l)=>n+l.value,0))}</strong> Pipeline value</span><span><strong>{money(filtered.reduce((n,l)=>n+l.value*(['Lost','On Hold'].includes(l.stage)?0:l.stage==='Deal Closed'?1:Math.max(0.15,(d.stages.indexOf(l.stage)+1)/d.stages.length)),0))}</strong> Weighted forecast</span><span><strong>{filtered.length}</strong> Opportunities</span></div>}
   <div className="record-toolbar">
     <div className="segmented" aria-label="Record view">{([['Table',Table2],['Board',GitBranch],['List',LayoutList]] as const).map(([v,Icon])=><button key={v} aria-pressed={view===v} onClick={()=>switchView(v)}><Icon size={15}/> {v}</button>)}</div>
     <label className="inline-search"><Search size={16}/><input aria-label="Search records" placeholder="Search records…" value={filters.query} onChange={e=>setFilter('query',e.target.value)}/></label>
     <button className="button" aria-expanded={showFilters} onClick={()=>setShowFilters(!showFilters)}><Filter size={14}/> Filters</button>
     {view==='Table'&&<button className="button" aria-expanded={showCols} onClick={()=>setShowCols(!showCols)}><Columns3 size={15}/> Columns</button>}
     <select aria-label="Saved views" value="" onChange={e=>{const item=quickViews.find(v=>v.name===e.target.value);setFilters(item?.filters??defaultFilters);setPage(0);setSelected([])}}><option value="">Saved views</option><option value="all">All records</option>{quickViews.map(v=><option key={v.name}>{v.name}</option>)}</select>
     <button className="button" onClick={()=>{setViewName('');setDialog('view')}}>Save view</button>
   </div>
   {showFilters&&<div className="filter-row"><select aria-label="Filter by stage" value={filters.stage} onChange={e=>setFilter('stage',e.target.value)}><option value="">All stages</option>{d.stages.map(s=><option key={s}>{s}</option>)}</select><select aria-label="Filter by owner" value={filters.owner} onChange={e=>setFilter('owner',e.target.value)}><option value="">All owners</option>{owners.map(o=><option key={o}>{o}</option>)}</select><select aria-label="Filter by source" value={filters.source} onChange={e=>setFilter('source',e.target.value)}><option value="">All sources</option>{sources.map(o=><option key={o}>{o}</option>)}</select><select aria-label="Filter by verification" value={filters.verification} onChange={e=>setFilter('verification',e.target.value)}><option value="">All verification statuses</option><option value="verified">Verified</option><option value="unverified">Unverified</option></select><button className="button" onClick={()=>{setFilters(defaultFilters);setPage(0);setSelected([])}}>Clear filters</button></div>}
   {showCols&&view==='Table'&&<div className="filter-row">{columns.map(c=><label className="check-label" key={c}><input type="checkbox" checked={visible.includes(c)} onChange={()=>setVisible(visible.includes(c)?visible.filter(x=>x!==c):[...visible,c])}/>{c}</label>)}</div>}
   {!!selected.length&&<div className="filter-row selection"><strong>{selected.length} selected</strong><select aria-label="Bulk assign" value="" onChange={e=>move(selected,'owner',e.target.value)}><option value="">Assign owner</option>{owners.map(o=><option key={o}>{o}</option>)}</select><select aria-label="Bulk stage" value="" onChange={e=>move(selected,'stage',e.target.value)}><option value="">Change stage</option>{d.stages.map(s=><option key={s}>{s}</option>)}</select><button className="button danger" disabled={role==='Viewer'} onClick={()=>setDialog('delete')}><Trash2 size={15}/> Delete</button></div>}
   {view==='Board'?<div className="board">{d.stages.map((stage,i)=>{
     const records=filtered.filter(l=>l.stage===stage)
     return <section className={`board-column ${over===stage?'drop-active':''}`} key={stage} onDragOver={e=>{e.preventDefault();setOver(stage)}} onDragLeave={e=>{if(!(e.relatedTarget instanceof Node)||!e.currentTarget.contains(e.relatedTarget))setOver('')}} onDrop={e=>{e.preventDefault();setOver('');move([e.dataTransfer.getData('text/plain')],'stage',stage)}}>
       <header><span><InboxDot index={i}/>{stage}</span><span className="badge">{records.length}</span></header><p>{money(records.reduce((n,l)=>n+l.value,0))}</p>
       {records.map((l,j)=><article className="board-record panel" draggable={role!=='Viewer'} onDragStart={e=>{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',l.id)}} onDragEnd={()=>setOver('')} key={l.id}><button className="record-name" onClick={()=>openLead(l.id)}><Avatar name={l.name} index={j}/><span><strong>{l.name}</strong><small>{l.company}</small></span></button><div><strong>{money(l.value)}</strong><select disabled={role==='Viewer'} aria-label={`Move ${l.name}`} value={l.stage} onChange={e=>move([l.id],'stage',e.target.value)}>{d.stages.map(s=><option key={s}>{s}</option>)}</select></div></article>)}
       {!records.length&&<p className="board-empty">No records in this stage</p>}
     </section>})}</div>:<section className="panel record-panel">
     {view==='Table'?<div className="table-wrap"><table><thead><tr><th><input type="checkbox" aria-label="Select page" checked={allShown} onChange={()=>setSelected(s=>allShown?s.filter(id=>!shown.some(l=>l.id===id)):[...new Set([...s,...shown.map(l=>l.id)])])}/></th><th><button onClick={()=>sortBy('name')}>Name {sort.id==='name'&&(sort.desc?<ArrowDown size={12}/>:<ArrowUp size={12}/>)}</button></th>{columns.filter(c=>visible.includes(c)).map(c=><th key={c}><button onClick={()=>sortBy(colKey[c])}>{c} {sort.id===colKey[c]&&(sort.desc?<ArrowDown size={12}/>:<ArrowUp size={12}/>)}</button></th>)}</tr></thead><tbody>{shown.map((l,i)=><tr key={l.id}><td><input type="checkbox" aria-label={`Select ${l.name}`} checked={selected.includes(l.id)} onChange={()=>toggleOne(l.id)}/></td><td><button className="record-name" onClick={()=>openLead(l.id)}><Avatar name={l.name} index={i}/><span><strong>{l.name}</strong><small>{l.email}</small></span></button></td>{columns.filter(c=>visible.includes(c)).map(c=><td key={c}>{renderValue(l,c)}</td>)}</tr>)}</tbody></table></div>:<div className="record-list">{shown.map((l,i)=><article key={l.id}><button className="record-name" onClick={()=>openLead(l.id)}><Avatar name={l.name} index={i}/><span><strong>{l.name}</strong><small>{l.company} · {l.owner}</small></span></button>{renderValue(l,'Stage')}{money(l.value)}</article>)}</div>}
     {!shown.length&&<div className="empty-state"><Search size={24}/><strong>No matching records</strong><span>Change your filters or add a record.</span></div>}
     <footer className="pagination"><span>{filtered.length?currentPage*limit+1:0}–{Math.min((currentPage+1)*limit,filtered.length)} of {filtered.length} records</span><div><button className="button" aria-label="Previous page" disabled={!currentPage} onClick={()=>setPage(currentPage-1)}><ArrowLeft size={15}/></button><button className="button" aria-label="Next page" disabled={currentPage+1>=pageCount} onClick={()=>setPage(currentPage+1)}><ArrowRight size={15}/></button></div></footer>
   </section>}
   {dialog==='delete'&&<Dialog title="Delete records?" onClose={()=>setDialog('')}><div className="dialog-form"><p>Delete {selected.length} selected records from this workspace?</p><footer className="dialog-actions"><button className="button" onClick={()=>setDialog('')}>Cancel</button><button className="button danger" onClick={async()=>{await mockCRM.remove(scope,selected);setSelected([]);setDialog('');notify('Records deleted')}}>Delete records</button></footer></div></Dialog>}
   {dialog==='view'&&<Dialog title="Save current view" onClose={()=>setDialog('')}><form className="dialog-form" onSubmit={e=>{e.preventDefault();const name=viewName.trim();if(!name||name==='all')return;patch(prev=>({...prev,extra:{...prev.extra,leadViews:[...quickViews.filter(v=>v.name!==name),{name,filters}]}}));setDialog('');notify('View saved')}}><label>View name<input required value={viewName} onChange={e=>setViewName(e.target.value)} autoFocus/></label><footer className="dialog-actions"><button className="button primary">Save view</button></footer></form></Dialog>}
   {dialog==='import'&&<Dialog title="Import records from CSV" onClose={()=>setDialog('')}><div className="dialog-form"><p className="muted">Use Name, Company, Email and Phone columns. Preview up to 500 rows.</p><label>CSV file<input type="file" accept=".csv,text/csv" onChange={e=>void readImport(e.target.files?.[0])}/></label>{importError&&<p role="alert" className="form-error">{importError}</p>}{!!importRows.length&&<div className="table-wrap"><table><thead><tr><th>Name</th><th>Company</th><th>Email</th><th>Phone</th></tr></thead><tbody>{importRows.slice(0,6).map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div>}<footer className="dialog-actions"><button className="button primary" disabled={!importRows.length} onClick={importRecords}>Import {importRows.length||''} records</button></footer></div></Dialog>}
 </>
}
export function RecordDetail({id,onClose,onEdit,onAI,onFavourite,favourite}:{id:string;onClose:()=>void;onEdit:()=>void;onAI:()=>void;onFavourite:()=>void;favourite:boolean}){
 const {d,t,workspace,role,patch,notify}=useData(),record=d.leads.find(l=>l.id===id)
 const [tab,setTab]=useState('Activity'),[note,setNote]=useState(''),[taskDate,setTaskDate]=useState('')
 if(!record)return <div className="empty-state">This record is unavailable.<button className="button" onClick={onClose}>Back to records</button></div>
 const related=business(d,workspace)
 const qualification=related.qualifications.find(q=>q.leadId===id)
 const log=(text:string,update:Partial<Lead>={})=>patch(prev=>({...prev,leads:prev.leads.map(l=>l.id===id?{...l,...update,activity:[{id:uid(),text,date:new Date().toISOString()},...l.activity]}:l)}))
 const followUp=()=>{
   const title=`Follow up with ${record.name}`
   const activity={id:uid(),text:`Scheduled follow-up for ${dateLabel(taskDate)}`,date:new Date().toISOString()}
   patch(prev=>{
     const ops=(prev.extra.ops as OpsData|undefined)??{}
     const task={id:uid(),title,owner:record.owner,status:'Open',date:taskDate,kind:'Follow-up',priority:'Normal',customer:id,reminder:'On due date',recurrence:'Once'}
     const tasks=ops.tasks??seedOperations(prev.leads,owners,workspace.industry).tasks
     return {...prev,leads:prev.leads.map(l=>l.id===id?{...l,activity:[activity,...l.activity]}:l),extra:{...prev.extra,ops:{...ops,tasks:[task,...tasks]}}}
   })
   notify('Follow-up scheduled')
   setTaskDate('')
 }
 return <>
  <button className="text-link detail-back" onClick={onClose}><ArrowLeft size={15}/> Back to {plural(t.lead.toLowerCase())}</button>
  <div className="page-heading"><div className="detail-title"><Avatar name={record.name}/><div><h1>{record.name}</h1><p>{record.company||t.lead} · {record.stage}</p></div></div><div className="page-actions"><button className="button" onClick={onFavourite}>{favourite?'Remove favourite':'Add favourite'}</button><button className="button" onClick={onAI}>Ask Copilot</button><button className="button primary" disabled={role==='Viewer'} onClick={onEdit}>Edit record</button></div></div>
  <div className="context-navigation" aria-label="Lead workflows">{workspace.industry==='real'&&<button onClick={()=>navigate('estate','match~'+id)}>Property qualification and matching</button>}<button onClick={()=>navigate('qualification',id)}>Qualification · {qualification?.status??'Unqualified'}</button><button onClick={()=>navigate('telecalling','call-'+id)}>Simulate call</button><button onClick={()=>navigate('quotes','new-'+id)}>Create quotation</button><button onClick={()=>navigate('calendar','new-'+id)}>Schedule appointment</button><button onClick={()=>navigate('inbox')}>Customer inbox</button></div>
  <div className="detail-grid"><section className="panel detail-properties"><h2>Record details</h2><dl><div><dt>Email</dt><dd>{record.email||'—'}</dd></div><div><dt>Phone</dt><dd>{record.phone||'—'}</dd></div><div><dt>Source</dt><dd>{record.source}</dd></div><div><dt>Owner</dt><dd>{record.owner}</dd></div>{workspace.industry==='real'&&<div><dt>Lead age</dt><dd>{Math.max(0,Math.floor((Date.now()-Date.parse(record.created))/86400000))} days</dd></div>}<div><dt>Value</dt><dd>{money(record.value)}</dd></div><div><dt>Stage</dt><dd><select value={record.stage} disabled={role==='Viewer'} aria-label="Record stage" onChange={e=>log(`Moved to ${e.target.value}`,{stage:e.target.value})}>{d.stages.map(s=><option key={s}>{s}</option>)}</select></dd></div>{visibleFields(d).map(f=><div key={f.id}><dt>{f.label}</dt><dd>{record.custom[f.id]||'—'}</dd></div>)}<div><dt>Tags</dt><dd>{record.tags.join(', ')||'—'}</dd></div></dl></section>
  <div className="detail-main">{(related.quotes.some(q=>current(q).draft.leadId===id)||related.calls.some(c=>c.leadId===id))&&<section className="panel detail-properties"><h2>Related quotations and calls</h2><div className="page-actions">{related.quotes.filter(q=>current(q).draft.leadId===id).map(q=><button className="button" key={q.id} onClick={()=>navigate('quotes',q.id)}>{q.number} · {q.state}</button>)}{related.calls.filter(c=>c.leadId===id).map(c=><button className="button" key={c.id} onClick={()=>navigate('telecalling',c.id)}>Call · {dateLabel(c.date)}</button>)}</div></section>}<section className="panel detail-properties"><h2>AI summary <span className="badge">Simulated</span></h2><p>{record.name} came through {record.source}. {record.owner} owns this {t.lead.toLowerCase()} at the {record.stage} stage.</p><div className="score-row"><span><strong>{record.intent}/100</strong>Buying intent</span><span><strong>{record.risk}/100</strong>Fraud risk</span><span><strong>{record.verified?'Verified':'Unverified'}</strong>Contact verification</span></div><details><summary>Score evidence</summary><p>Fixture scores simulate review signals. Buying intent is independent of fraud risk and contact verification.</p></details></section>
  <section className="panel detail-properties"><div className="segmented">{['Activity','Notes','Follow-ups','Communications','Documents'].map(s=><button key={s} aria-pressed={tab===s} onClick={()=>setTab(s)}>{s}</button>)}</div>
  {tab==='Notes'&&role!=='Viewer'&&<form onSubmit={e=>{e.preventDefault();if(note.trim()){log(`Note: ${note.trim()}`);setNote('');notify('Note added')}}}><label>Internal note<textarea rows={3} value={note} onChange={e=>setNote(e.target.value)} required/></label><button className="button primary">Add note</button></form>}
  {tab==='Follow-ups'&&role!=='Viewer'&&<form onSubmit={e=>{e.preventDefault();followUp()}}><label>Follow-up date<input type="date" value={taskDate} onChange={e=>setTaskDate(e.target.value)} required/></label><button className="button primary"><CalendarClock size={15}/> Schedule follow-up</button></form>}
  {tab==='Documents'&&role!=='Viewer'&&<label>Attach document (filename only)<input type="file" onChange={e=>{const f=e.target.files?.[0];if(f)log(`Document: ${f.name}`)}}/></label>}
  <ul className="timeline">{record.activity.filter(a=>tab==='Activity'||(tab==='Notes'&&a.text.startsWith('Note:'))||(tab==='Follow-ups'&&a.text.startsWith('Scheduled follow-up'))||(tab==='Communications'&&/^(Call|Email|WhatsApp):/.test(a.text))||(tab==='Documents'&&a.text.startsWith('Document:'))).map(a=><li key={a.id}><InboxDot/><div><strong>{a.text}</strong><small>{dateLabel(a.date)}</small></div></li>)}</ul>
  {tab==='Communications'&&<p className="muted">Open the inbox to review and simulate customer replies.</p>}
  </section></div></div>
 </>
}
