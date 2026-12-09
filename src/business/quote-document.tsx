'use client'
import Image from 'next/image'
import {dateLabel} from '../crm'
import {calculate} from './model'
import type {QuoteDraft,QuotePackage} from './contracts'

export const inr=(amount:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:2}).format(amount)
function words(n:number):string{
 const ones=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen']
 const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety']
 if(n<20)return ones[n]
 if(n<100)return tens[Math.floor(n/10)]+(n%10?' '+words(n%10):'')
 for(const [value,label] of [[10000000,'crore'],[100000,'lakh'],[1000,'thousand'],[100,'hundred']] as const){
  if(n>=value)return words(Math.floor(n/value))+' '+label+(n%value?' '+words(n%value):'')
 }
 return ''
}
export function DocumentPreview({brand,number,draft,pkg}:{brand:string;number:string;draft:QuoteDraft;pkg:QuotePackage}){
 const t=draft.template, totals=calculate(draft,pkg)
 const rupees=Math.floor(totals.total),paise=Math.round((totals.total-rupees)*100)
 return <article className={'quote-paper '+(t.typeface==='Serif'?'paper-serif':'')} data-paper={t.paper} style={{'--document-accent':t.color,'--document-margin':t.margin+'px'} as React.CSSProperties}>
  <header className={'paper-header '+(t.logoPosition==='Right'?'paper-reverse':'')}><div className="paper-brand">{t.logoData?<Image unoptimized width={90} height={32} className="paper-logo" src={t.logoData} alt={t.logoName||brand}/>:t.logoName?<span>{t.logoName}</span>:<strong>{brand}</strong>}</div><div><strong>{t.header}</strong><small>{number}</small></div></header>
  <div className="paper-title"><h2>{draft.title||'Untitled quotation'}</h2><span>{pkg.name}</span></div>
  <dl className="paper-meta"><div><dt>Prepared for</dt><dd>{draft.customer||'Customer name required'}</dd></div><div><dt>Valid through</dt><dd>{draft.validUntil?dateLabel(draft.validUntil+'T12:00:00'):'Date required'}</dd></div></dl>
  {draft.requirements&&<p className="paper-copy">{draft.requirements}</p>}
  <div className="table-wrap"><table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th>{t.showTax&&<th>Tax</th>}</tr></thead><tbody>{pkg.lines.map(line=><tr key={line.id}><td>{line.description||'Line description'}{line.optional&&<small>Optional · excluded</small>}{line.specification&&<small>{line.specification}</small>}</td><td>{line.quantity} {line.unit}</td><td>{line.rate===null?'Review':inr(line.rate)}</td>{t.showTax&&<td>{line.tax===null?'Review':line.tax+'%'}</td>}</tr>)}</tbody></table></div>
  <dl className="paper-totals"><div><dt>Subtotal</dt><dd>{inr(totals.subtotal)}</dd></div>{totals.discount!==0&&<div><dt>Discount</dt><dd>{inr(totals.discount)}</dd></div>}{totals.taxes.filter(x=>x.amount!==0).map(x=><div key={x.rate}><dt>Tax at {x.rate}%</dt><dd>{inr(x.amount)}</dd></div>)}{totals.rounding!==0&&<div><dt>Rounding</dt><dd>{inr(totals.rounding)}</dd></div>}<div className="paper-total"><dt>Grand total</dt><dd>{inr(totals.total)}</dd></div>{draft.advance>0&&<><div><dt>Advance</dt><dd>{inr(draft.advance)}</dd></div><div><dt>Balance</dt><dd>{inr(totals.due)}</dd></div></>}</dl>
  {Number.isFinite(rupees)&&rupees>=0&&<p className="paper-copy">Amount in words · {words(rupees)} rupees{paise?' and '+words(paise)+' paise':''}</p>}
  {draft.milestones&&<section><h3>Payment milestones</h3><p className="paper-copy">{draft.milestones}</p></section>}{pkg.warranty&&<section><h3>Warranty</h3><p className="paper-copy">{pkg.warranty}</p></section>}
  {draft.terms&&<section><h3>Terms and conditions</h3><p className="paper-copy">{draft.terms}</p></section>}{draft.notes&&<section><h3>Notes</h3><p className="paper-copy">{draft.notes}</p></section>}
  <footer><span>{t.footer}</span><span>{t.signature}</span></footer>
 </article>
}

export function PackageComparison({draft}:{draft:QuoteDraft}){
 if(draft.packages.length<2)return null
 return <div className="table-wrap package-comparison"><table><thead><tr><th>Package</th>{draft.packages.map(p=><th key={p.id}>{p.name}</th>)}</tr></thead><tbody>
 <tr><th>Included scope</th>{draft.packages.map(p=><td key={p.id}><ul>{p.lines.filter(l=>!l.optional).map(l=><li key={l.id}>{l.description||'Item'} · {l.quantity} {l.unit}{l.specification?' · '+l.specification:''}</li>)}</ul></td>)}</tr>
 <tr><th>Optional additions</th>{draft.packages.map(p=><td key={p.id}>{p.lines.filter(l=>l.optional).map(l=>l.description).join(', ')||'—'}</td>)}</tr>
 <tr><th>Warranty</th>{draft.packages.map(p=><td key={p.id}>{p.warranty||'—'}</td>)}</tr>
 <tr><th>Total</th>{draft.packages.map(p=><td key={p.id}><strong>{inr(calculate(draft,p).total)}</strong></td>)}</tr>
 </tbody></table></div>
}
