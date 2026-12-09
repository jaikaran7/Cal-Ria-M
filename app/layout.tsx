import type {Metadata} from 'next'
import './globals.css'
import './design-system.css'
import './business.css'

export const metadata:Metadata={title:'Cal-Ria-M | CRM Workspace',description:'Caliberont Technologies CRM workspace'}
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>
}
