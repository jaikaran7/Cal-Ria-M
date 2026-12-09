'use client'
import {useEffect,useState} from 'react'
import dynamic from 'next/dynamic'
import {Activity,AudioLines,Bell,BookOpen,Box,Building2,CalendarDays,ChartNoAxesCombined,Check,ChevronDown,ChevronRight,ChevronsUpDown,CircleDollarSign,CircleHelp,Command,Contact,FileText,FlaskConical,GitBranch,Grid2X2,Inbox,LayoutDashboard,ListTodo,Menu,MessageSquareText,Moon,PanelLeftClose,PlayCircle,Plus,Search,Settings,ShieldCheck,SlidersHorizontal,Star,Sun,Users,Workflow,X} from 'lucide-react'
import {plural,templates,useCRM} from './crm'
import {Avatar,Dashboard} from './dashboard'
import {Dialog,LeadEditor,RecordDetail,Records} from './records'
import {DemoWalkthrough} from './demo'
const loading = () => <p className="empty-state" role="status">Loading workspace module…</p>
const WorkspaceSettings = dynamic(()=>import('./settings').then(m=>m.Settings),{loading})
const Auth = dynamic(()=>import('./settings').then(m=>m.Auth),{loading})
const Copilot = dynamic(()=>import('./studios').then(m=>m.Copilot),{loading})
const Studios = dynamic(()=>import('./studios').then(m=>m.Studios),{loading})
const Quotations=dynamic(()=>import('./business/quotations').then(m=>m.Quotations),{loading})
const QualificationWorkspace=dynamic(()=>import('./business/workspaces').then(m=>m.QualificationWorkspace),{loading})
const Telecalling=dynamic(()=>import('./business/workspaces').then(m=>m.Telecalling),{loading})
const Projects=dynamic(()=>import('./business/workspaces').then(m=>m.Projects),{loading})
const OwnerAssistant=dynamic(()=>import('./business/workspaces').then(m=>m.OwnerAssistant),{loading})
const BusinessMemory=dynamic(()=>import('./business/workspaces').then(m=>m.BusinessMemory),{loading})
const SecurityControls=dynamic(()=>import('./business/workspaces').then(m=>m.SecurityControls),{loading})
const Commercial=dynamic(()=>import('./business/workspaces').then(m=>m.Commercial),{loading})
const RealEstateWorkspace=dynamic(()=>import('./real-estate/workspace').then(m=>m.RealEstateWorkspace),{loading})
const Modules = dynamic(()=>import('./modules').then(m=>m.Modules),{loading})

const navigation=[
 {name:'OVERVIEW',items:[['dashboard','Overview',LayoutDashboard]]},
 {name:'CRM',items:[['leads','Leads',Users],['qualification','Qualification',Check],['deals','Pipelines',GitBranch],['contacts','Contacts',Contact],['companies','Companies',Building2]]},
 {name:'TELECALLING',items:[['telecalling','Telecalling',AudioLines],['voice','Voice studio',SlidersHorizontal]]},
 {name:'QUOTATIONS',items:[['quotes','Quotations',FileText]]},
 {name:'OPERATIONS',items:[['projects','Operations',Box],['tasks','Tasks',ListTodo],['catalog','Catalogue',Box],['bookings','Bookings',CalendarDays],['payments','Payments',CircleDollarSign]]},
 {name:'COMMUNICATIONS',items:[['inbox','Inbox',Inbox],['owner-assistant','WhatsApp owner assistant',MessageSquareText]]},
 {name:'CALENDAR',items:[['calendar','Calendar',CalendarDays]]},
 {name:'AI WORKSPACE',items:[['memory','AI workspace',BookOpen],['intelligence','Lead intelligence',ShieldCheck],['research','Research studio',FlaskConical],['agents','Agent studio',SlidersHorizontal],['automation','Automations',Workflow],['knowledge','Knowledge base',BookOpen]]},
 {name:'ANALYTICS',items:[['analytics','Analytics',ChartNoAxesCombined],['marketing','Marketing',Activity]]},
] as const
const parentModule:Record<string,string>={qualification:'leads',telecalling:'voice',projects:'tasks','owner-assistant':'inbox',memory:'knowledge','legacy-quotes':'quotes'}
const studios=['intelligence','research','agents','voice','automation','knowledge']
const settings=['settings','admin','platform']
const administrativePages=[{id:'settings',label:'Workspace settings',icon:Settings},{id:'admin',label:'Administration',icon:Building2},{id:'platform',label:'Platform admin',icon:ShieldCheck},{id:'commercial',label:'Subscription and usage',icon:CircleDollarSign},{id:'security-controls',label:'Security and data',icon:ShieldCheck}]
type MenuId='workspace'|'notifications'|'profile'|'create'|'recent'|'help'|''
function readRoute(){const [page,record]=window.location.hash.slice(1).split('/');return {page:page==='legacy-quotes'?'quotes':page||'dashboard',record:record||''}}
export function Shell(){
 const state=useCRM()
 const {workspaceId,workspaces,db,notifications,theme,role,patch}=state
 const w=workspaces.find(x=>x.id===workspaceId)??workspaces[0]
 const t=templates[w.industry],d=db[w.id]
 const config=d.extra.settings as {brandName?:string;navAliases?:Record<string,string>}|undefined
 const [hydrated,setHydrated]=useState(false),[page,setPage]=useState('dashboard'),[record,setRecord]=useState('')
 const [menu,setMenu]=useState<MenuId>(''),[compact,setCompact]=useState(false),[mobile,setMobile]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState(''),[ai,setAi]=useState(false),[editor,setEditor]=useState<'new'|'edit'|''>(''),[auth,setAuth]=useState(false),[demo,setDemo]=useState(false),[demoStep,setDemoStep]=useState(0),[toast,setToast]=useState('')
 useEffect(()=>{
   void useCRM.persist.rehydrate()
   const update=()=>{const route=readRoute();setPage(route.page);setRecord(route.record)}
   update();setHydrated(true);window.addEventListener('hashchange',update)
   return ()=>window.removeEventListener('hashchange',update)
 },[])
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 useEffect(()=>{
   const listener=(e:KeyboardEvent)=>{
     if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(s=>!s);setMenu('')}
     if(e.key==='Escape'){setMenu('');setMobile(false)}
   }
   document.addEventListener('keydown',listener)
   return ()=>document.removeEventListener('keydown',listener)
 },[])
 useEffect(()=>{
   return useCRM.subscribe((s,previous)=>{
     if(s.notifications[0]?.id!==previous.notifications[0]?.id)setToast(s.notifications[0]?.message??'')
   })
 },[])
 useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),3600);return ()=>clearTimeout(timer)},[toast])
 useEffect(()=>{
   if(!menu||menu==='help')return
   const dismiss=(e:PointerEvent)=>{if(!(e.target as HTMLElement).closest('[data-popover]'))setMenu('')}
   document.addEventListener('pointerdown',dismiss)
   return ()=>document.removeEventListener('pointerdown',dismiss)
 },[menu])
 const favs=(d.extra.favourites as string[]|undefined)??[]
 const recent=(d.extra.recent as string[]|undefined)??[]
 const lead=d.leads.find(l=>l.id===record)
 const labels:Record<string,string>={leads:plural(t.lead),deals:t.deal==='Deal'?'Pipelines':`${t.deal} pipeline`,catalog:t.catalog,bookings:t.booking,calendar:t.appointment==='Meetings'?'Calendar':t.appointment}
 const canAdmin=!['Member','Sales executive','Viewer','Agent','Executive'].includes(role)
 const canPlatform=/owner|super|platform/i.test(role)
 const activeNavigation=navigation.map(group=>({...group,items:group.items.filter(([id])=>id==='dashboard'||((d.modules.includes(parentModule[id]??id)||['leads','qualification'].includes(id))&&(!['Viewer','Agent'].includes(role)||!['automation','agents','marketing'].includes(id))))}))
 const links=[...activeNavigation.flatMap(g=>g.items.map(([id,label,icon])=>({id,label:config?.navAliases?.[id]||labels[id]||label,icon}))),...administrativePages.filter(p=>p.id==='settings'||(['admin','commercial','security-controls'].includes(p.id)&&canAdmin)||(p.id==='platform'&&canPlatform))]
 const pinned=['dashboard','leads','telecalling','quotes','projects','inbox','calendar','memory','analytics']
 const shortcuts=['deals','contacts','tasks']
 const context=activeNavigation.find(g=>g.items.some(([id])=>id===page))
 const visiblePage=links.some(l=>l.id===page)?page:'dashboard'
 const estateSection:Record<string,string>={'':'Overview',intake:'Lead inbox',inventory:'Projects & inventory',match:'Property matching',visits:'Site visits',reservations:'Reservations',team:'Agents',automation:'Automation',integrations:'Integrations'}
 const title=page==='estate'&&w.industry==='real'?`Real estate · ${estateSection[record.split('~')[0]]??'Workspace'}`:links.find(l=>l.id===visiblePage)?.label??'Overview'
 const go=(id:string,recordId='')=>{
   setPage(id);setRecord(recordId);setMenu('');setMobile(false);setSearch(false);setQuery('')
   window.location.hash=recordId?`${id}/${recordId}`:id
   document.getElementById('main-content')?.scrollTo(0,0)
 }
 const openLead=(id:string)=>{
   patch(prev=>({...prev,extra:{...prev.extra,recent:[id,...((prev.extra.recent as string[]|undefined)??[]).filter(x=>x!==id)].slice(0,10)}}))
   go('leads',id)
 }
 const updateFavourite=()=>{
   patch(prev=>({...prev,extra:{...prev.extra,favourites:favs.includes(record)?favs.filter(id=>id!==record):[...favs,record]}}))
 }
 const openSearch=()=>{setQuery('');setSearch(true);setMenu('')}
 const openCreate=()=>{if(role==='Viewer'){state.notify('Your demo role has read-only record access.');return}setEditor('new');setMenu('')}
 const toggleMenu=(id:MenuId)=>setMenu(menu===id?'':id)
 const switchWorkspace=(id:string)=>{state.switchWorkspace(id);setAi(false);go('dashboard')}
 const chooseOrg=(org:string)=>{const target=workspaces.find(x=>x.org===org);if(target)switchWorkspace(target.id)}
 const matchLinks=links.filter(l=>l.label.toLowerCase().includes(query.toLowerCase())).slice(0,8)
 const matchQuotes=query?(d.extra.business as {quotes?:{id:string;number:string;versions:{draft:{title:string;customer:string}}[]}[]}|undefined)?.quotes?.filter(q=>[q.number,q.versions.at(-1)?.draft.title,q.versions.at(-1)?.draft.customer].join(' ').toLowerCase().includes(query.toLowerCase())).slice(0,5)??[]:[]
 const matchLeads=query?d.leads.filter(l=>[l.name,l.company,l.email].join(' ').toLowerCase().includes(query.toLowerCase())).slice(0,6):[]
 if(!hydrated)return <div className="boot"><span className="brand-mark"><Grid2X2 size={19}/></span><strong>Cal-Ria-M</strong><span>Loading workspace…</span></div>
 return <div className={`app-shell ${compact?'sidebar-compact':''}`}>
  {mobile&&<button className="mobile-scrim" aria-label="Close navigation" onClick={()=>setMobile(false)}/>}
  <aside className={`sidebar ${mobile?'sidebar-open':''}`}>
   <button className="brand-mark rail-brand" aria-label="Cal-Ria-M overview" onClick={()=>go('dashboard')}><Grid2X2 size={20} strokeWidth={2.2}/></button>
   <nav className="sidebar-nav" aria-label="Main navigation">
    {activeNavigation.map(group=><div className="nav-group" key={group.name}><div className="nav-label">{group.name}</div>{group.items.map(([id,label,Icon])=>{
     const name=config?.navAliases?.[id]||labels[id]||label
     return <button className={`nav-item ${visiblePage===id||context?.name!=='OVERVIEW'&&pinned.includes(id)&&compact&&context?.items[0]?.[0]===id?'active':''} ${pinned.includes(id)?'rail-pinned':shortcuts.includes(id)?'rail-shortcut':'rail-secondary'}`} key={id} aria-label={name} data-tip={id==='leads'?'CRM':id==='inbox'?'Communications':name} aria-current={visiblePage===id?'page':undefined} onClick={()=>go(id)}><Icon size={18}/><span>{name}</span>{id==='inbox'&&<i/>}</button>
    })}</div>)}
   </nav>
   <div className="sidebar-footer">
    <button className={`nav-item rail-expand ${!pinned.includes(visiblePage)&&visiblePage!=='settings'?'branch-active':''}`} aria-label={compact?'Expand navigation':'Collapse navigation'} aria-expanded={!compact} data-tip={compact?'All modules':'Collapse navigation'} onClick={()=>setCompact(!compact)}><PanelLeftClose size={18}/><span>Collapse navigation</span></button>
    <button className={`nav-item ${visiblePage==='settings'?'active':''}`} onClick={()=>go('settings')} aria-label="Settings" data-tip="Settings"><Settings size={18}/><span>Settings</span></button>
    <button className="nav-item" aria-label="Help & shortcuts" data-tip="Help & shortcuts" onClick={()=>setMenu('help')}><CircleHelp size={18}/><span>Help & shortcuts</span></button>
   </div>
  </aside>
  <div className="work-area">
   <header className="topbar">
     <button aria-label="Open navigation" aria-expanded={mobile} className="icon-button mobile-toggle" onClick={()=>setMobile(!mobile)}><Menu size={20}/></button>
     <div className="header-context"><strong className="wordmark">Cal-Ria-M</strong>   <div className="sidebar-selector" data-popover>
     <button className="workspace-select" onClick={()=>toggleMenu('workspace')} aria-expanded={menu==='workspace'} aria-label="Switch workspace"><span className="workspace-mark"><Building2 size={17}/></span><span className="workspace-label"><strong>{config?.brandName||w.name}</strong><small>{w.org}</small></span><ChevronsUpDown className="select-arrow" size={15}/></button>
     {menu==='workspace'&&<div className="popup sidebar-popup"><div className="popup-label">Workspaces</div>{workspaces.map(x=><button key={x.id} onClick={()=>switchWorkspace(x.id)}><Building2 size={16}/><span>{x.name}<small>{x.org}</small></span>{w.id===x.id&&<Check size={15}/>}</button>)}<button onClick={()=>{setMenu('');setAuth(true)}}><Plus size={16}/> Set up a workspace</button><div className="popup-label">Organisations</div>{[...new Set(workspaces.map(x=>x.org))].map(org=><button key={org} onClick={()=>chooseOrg(org)}><Building2 size={15}/>{org}{org===w.org&&<Check size={14}/>}</button>)}</div>}
   </div>
<div className="crumbs" aria-label="Current location"><ChevronRight size={13}/><span>{title}</span>{lead&&<><ChevronRight size={13}/><span>{lead.name}</span></>}</div></div>
     <div className="top-actions">
      <button className="search-trigger" onClick={openSearch} aria-label="Search and command palette"><Search size={16}/><span>Search anything…</span><kbd>⌘ K</kbd></button>
      <button className="button demo-trigger" onClick={()=>{setDemo(true);setMenu('')}} aria-label="Open product walkthrough"><PlayCircle size={15}/><span>Product demo</span></button>
      <div className="top-pop" data-popover><button className="icon-button" title="Quick create" aria-label="Quick create" aria-expanded={menu==='create'} onClick={()=>toggleMenu('create')}><Plus size={20}/></button>{menu==='create'&&<div className="popup"><div className="popup-label">Quick create</div><button onClick={openCreate}><Users size={16}/> New {t.lead.toLowerCase()}</button><button onClick={()=>go('tasks','new')}><ListTodo size={16}/> Create task</button><button onClick={()=>go('quotes','new')}><FileText size={16}/> Create quotation</button><button onClick={()=>go('calendar','new')}><CalendarDays size={16}/> Schedule appointment</button></div>}</div>
      <div className="top-pop recent-control" data-popover><button className="icon-button" title="Recent records and favourites" aria-label="Recent records and favourites" onClick={()=>toggleMenu('recent')}><Star size={18}/></button>{menu==='recent'&&<div className="popup"><div className="popup-label">Favourites</div>{favs.length?d.leads.filter(l=>favs.includes(l.id)).map(l=><button key={l.id} onClick={()=>openLead(l.id)}><Star size={14}/>{l.name}</button>):<p>No favourites yet.</p>}<div className="popup-label">Recent records</div>{recent.length?recent.map(id=>d.leads.find(l=>l.id===id)).map(l=>l&&<button key={l.id} onClick={()=>openLead(l.id)}><Users size={14}/>{l.name}</button>):<p>No recent records yet.</p>}</div>}</div>
      <div className="top-pop" data-popover><button className="icon-button bell" title="Notifications" aria-label="Notifications" aria-expanded={menu==='notifications'} onClick={()=>toggleMenu('notifications')}><Bell size={18}/>{notifications.some(n=>!n.read)&&<i/>}</button>{menu==='notifications'&&<div className="popup notice-popup"><div className="popup-label">Notifications <button className="text-link" onClick={state.readNotifications}>Mark all read</button></div>{notifications.map(n=><p key={n.id} className={!n.read?'unread':''}>{n.message}</p>)}</div>}</div>
      <button className="button copilot-trigger" aria-label="Open Copilot" aria-pressed={ai} onClick={()=>setAi(!ai)}><MessageSquareText size={16}/><span>Copilot</span></button>
      <div className="top-pop" data-popover><button className="profile-trigger" title="User profile" aria-label="User profile" onClick={()=>toggleMenu('profile')}><Avatar name="Aarav Mehta"/><ChevronDown size={13}/></button>{menu==='profile'&&<div className="popup"><div className="popup-label">Aarav Mehta · {role}</div><label className="profile-role">Demo role<select aria-label="Switch demo role" value={role} onChange={e=>{state.setRole(e.target.value);setMenu('')}}>{[...new Set(['Owner','Admin','Manager','Executive','Viewer','Super Admin',role])].map(r=><option key={r}>{r}</option>)}</select></label><button onClick={()=>{state.toggleTheme();setMenu('')}}>{theme==='light'?<Moon size={16}/>:<Sun size={16}/>} {theme==='light'?'Dark':'Light'} theme</button>{administrativePages.filter(p=>links.some(l=>l.id===p.id)).map(p=><button key={p.id} onClick={()=>go(p.id)}><p.icon size={16}/>{p.label}</button>)}<button onClick={()=>{setMenu('');setAuth(true)}}><Contact size={16}/> Sign-in and onboarding</button></div>}</div>
     </div>
   </header>
   <main id="main-content" className="main"><div className="content" key={w.id}>
    {/* Module navigation lives in the primary sidebar. Module views can use local tabs for tightly related work. */}
    {['settings','admin','commercial','platform','security-controls'].includes(visiblePage)&&<nav className="context-navigation" aria-label="Settings navigation">{administrativePages.filter(p=>links.some(l=>l.id===p.id)).map(p=><button key={p.id} aria-current={visiblePage===p.id?'page':undefined} onClick={()=>go(p.id)}><p.icon size={14}/>{p.label}</button>)}</nav>}
    {visiblePage==='estate'?<RealEstateWorkspace key={record} route={record} openLead={openLead}/>:visiblePage==='dashboard'?w.industry==='real'?<RealEstateWorkspace key={record} route={page==='estate'?record:''} openLead={openLead}/>:<Dashboard go={go} openLead={openLead} create={openCreate} onAI={()=>setAi(true)}/>:visiblePage==='leads'||visiblePage==='deals'?(record?<RecordDetail key={record} id={record} onClose={()=>go('leads')} onEdit={()=>setEditor('edit')} onAI={()=>setAi(true)} onFavourite={updateFavourite} favourite={favs.includes(record)}/>:<Records key={visiblePage} deals={visiblePage==='deals'} openLead={openLead} create={openCreate}/>):visiblePage==='quotes'?<Quotations key={record} route={record} openLead={openLead}/>:visiblePage==='qualification'?<QualificationWorkspace key={record} route={record} openLead={openLead}/>:visiblePage==='telecalling'?<Telecalling key={record} route={record} openLead={openLead}/>:visiblePage==='projects'?<Projects route={record}/>:visiblePage==='owner-assistant'?<OwnerAssistant/>:visiblePage==='memory'?<BusinessMemory/>:visiblePage==='commercial'?<Commercial/>:visiblePage==='security-controls'?<SecurityControls/>:settings.includes(visiblePage)?<WorkspaceSettings key={visiblePage} page={visiblePage}/>:studios.includes(visiblePage)?<Studios key={visiblePage} page={visiblePage}/>:<Modules key={visiblePage+record} page={visiblePage==='legacy-quotes'?'quotes':visiblePage} route={record} openLead={openLead}/>}
   </div></main>
  </div>
  {search&&<Dialog title="Search workspace" onClose={()=>setSearch(false)}><div className="command-search"><Search size={19}/><input autoFocus aria-label="Search pages and records" placeholder="Search pages and records…" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){if(matchLeads[0])openLead(matchLeads[0].id);else if(matchQuotes[0])go('quotes',matchQuotes[0].id);else if(matchLinks[0])go(matchLinks[0].id)}}}/></div><div className="command-results">{matchLeads.length>0&&<><div className="popup-label">Records</div>{matchLeads.map(l=><button key={l.id} onClick={()=>openLead(l.id)}><Avatar name={l.name}/>{l.name}<small>{l.company}</small></button>)}</>}{matchQuotes.length>0&&<><div className="popup-label">Quotations</div>{matchQuotes.map(q=><button key={q.id} onClick={()=>go('quotes',q.id)}><FileText size={16}/>{q.versions.at(-1)?.draft.title}<small>{q.number}</small></button>)}</>}{matchLinks.length>0&&<><div className="popup-label">Pages</div>{matchLinks.map(({id,label,icon:Icon})=><button key={id} onClick={()=>go(id)}><Icon size={17}/>{label}<ChevronRight size={14}/></button>)}</>}{!(matchLinks.length||matchLeads.length||matchQuotes.length)&&<p className="empty-state">No matching pages or records.</p>}</div></Dialog>}
  {menu==='help'&&<Dialog title="Keyboard shortcuts" onClose={()=>setMenu('')}><div className="dialog-form shortcuts"><p><Command size={16}/> Open search <kbd>⌘ / Ctrl + K</kbd></p><p>Close menus and dialogs <kbd>Esc</kbd></p><p>Open selected search result <kbd>Enter</kbd></p></div></Dialog>}
  {demo&&<DemoWalkthrough step={demoStep} onStepChange={setDemoStep} onClose={()=>setDemo(false)} go={go}/>}
  {editor&&<LeadEditor record={editor==='edit'?lead:undefined} onClose={()=>setEditor('')} onSave={id=>{setEditor('');openLead(id)}}/>}
  {auth&&<Auth onClose={()=>{setAuth(false);go('dashboard')}}/>}
  {ai&&<Copilot key={w.id} onClose={()=>setAi(false)} recordId={record||undefined}/>}
  {toast&&<div className="toast" role="status"><Check size={17}/>{toast}<button className="icon-button" onClick={()=>setToast('')} aria-label="Dismiss notification"><X size={16}/></button></div>}
 </div>
}
