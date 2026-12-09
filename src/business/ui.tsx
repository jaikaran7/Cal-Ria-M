'use client'
import {PillTab,PillTabList} from '@/components/base/tabs/pill-tab'
import {useEffect,useState,type ReactNode} from 'react'
import {ArrowRight,AudioLines,Mic,Pause,Play,Square} from 'lucide-react'

export const navigate=(page:string,id='')=>{window.location.hash=id?page+'/'+id:page}
export function Heading({title,description,actions}:{title:string;description:string;actions?:ReactNode}){
 return <header className="page-heading business-heading"><div><h1>{title}</h1><p>{description}</p></div><div className="page-actions">{actions}</div></header>
}
export function Section({title,sub,actions,children}:{title:string;sub?:string;actions?:ReactNode;children:ReactNode}){
 return <section className="panel business-section"><div className="section-heading"><div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>{actions}</div><div className="business-section-body">{children}</div></section>
}
export function Tabs({items,active,onSelect}:{items:string[];active:string;onSelect:(name:string)=>void}){
 return <nav className="business-tabs" aria-label="Workspace views"><PillTabList aria-label="Views">{items.map(i=><PillTab key={i} className="boardui-workspace-tab" variant="gray" isSelected={active===i} onSelect={()=>onSelect(i)}>{i}</PillTab>)}</PillTabList></nav>
}
export function Empty({text,action,label}:{text:string;action?:()=>void;label?:string}){
 return <div className="empty-state"><p>{text}</p>{action&&<button className="button" onClick={action}>{label} <ArrowRight size={14}/></button>}</div>
}
export function useFeedback(){
 const [error,setError]=useState(''),[busy,setBusy]=useState(false)
 const run=async(fn:()=>Promise<unknown>|unknown)=>{
  setError('');setBusy(true)
  try{await fn()}catch(err){setError(err instanceof Error?err.message:'This action could not be completed.')}finally{setBusy(false)}
 }
 return {error,busy,run,setError}
}
export function Feedback({error,busy}:{error:string;busy?:boolean}){
 return <>{error&&<p role="alert" className="form-error">{error}</p>}{busy&&<p role="status" className="muted">Processing workspace action…</p>}</>
}
export function useObjectURL(file?:File){
 const [url,setUrl]=useState('')
 useEffect(()=>{if(!file){setUrl('');return}const next=URL.createObjectURL(file);setUrl(next);return ()=>URL.revokeObjectURL(next)},[file])
 return url
}
export function VoiceInput({value,onChange}:{value:string;onChange:(text:string)=>void}){
 const [recording,setRecording]=useState<'idle'|'running'|'paused'|'done'>('idle'),[seconds,setSeconds]=useState(0),[playing,setPlaying]=useState(false),[file,setFile]=useState<File>(),[language,setLanguage]=useState('English')
 const url=useObjectURL(file)
 useEffect(()=>{if(recording!=='running')return;const id=setInterval(()=>setSeconds(n=>n+1),1000);return ()=>clearInterval(id)},[recording])
 useEffect(()=>{if(!playing)return;const timeout=setTimeout(()=>setPlaying(false),Math.max(1200,seconds*1000));return ()=>clearTimeout(timeout)},[playing,seconds])
 return <div className="business-form"><p className="muted">Demo recorder. Uploaded audio can play locally. The simulator creates a sample transcript for review.</p><div className="form-grid"><label>Voice language<select value={language} onChange={e=>setLanguage(e.target.value)}>{['English','Hindi','Telugu','Mixed'].map(i=><option key={i}>{i}</option>)}</select></label><label>Upload voice note<input type="file" accept="audio/*" onChange={e=>setFile(e.target.files?.[0])}/></label></div>
 <div className="voice-meter" data-active={recording==='running'||playing}><AudioLines size={19}/><div aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{height:5+(i*13)%25,animationDelay:i*25+'ms'}}/>)}</div><strong>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</strong></div>
 <div className="page-actions">{recording==='running'?<button type="button" className="button" onClick={()=>setRecording('paused')}><Pause size={15}/> Pause</button>:<button type="button" className="button" onClick={()=>{if(recording!=='paused')setSeconds(0);setRecording('running')}}><Mic size={15}/> {recording==='paused'?'Resume':'Start simulated recording'}</button>}
 {['running','paused'].includes(recording)&&<button type="button" className="button" onClick={()=>setRecording('done')}><Square size={14}/> Stop</button>}
 {recording==='done'&&!url&&<button type="button" className="button" onClick={()=>setPlaying(!playing)}><Play size={14}/> {playing?'Stop preview':'Play timing preview'}</button>}
 {(recording==='done'||file)&&<button type="button" className="button" onClick={()=>onChange(language==='Hindi'?'स्थल निरीक्षण और स्थापना की लिखित पुष्टि भेजें।':language==='Telugu'?'సైట్ సందర్శన మరియు ఇన్‌స్టాలేషన్ వివరాలు పంపండి.':'Site inspection; Supply and installation; Confirm delivery timing')}>Load demo transcript</button>}</div>
 {url&&<audio controls src={url} aria-label="Uploaded voice note"/>}<label>Editable transcript<textarea rows={3} value={value} onChange={e=>onChange(e.target.value)} placeholder="Review or type the transcript before continuing"/></label></div>
}
