import {CustomerQuote} from '../../../src/business/portal'
export default async function Page({params}:{params:Promise<{token:string}>}){
 return <CustomerQuote token={(await params).token}/>
}
