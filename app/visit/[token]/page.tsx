import {VisitPortal} from '../../../src/real-estate/portal'
export default async function Page({params}:{params:Promise<{token:string}>}){
 return <VisitPortal token={(await params).token}/>
}
