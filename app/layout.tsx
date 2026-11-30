import type {Metadata} from 'next';import './globals.css';import Header from '@/components/Header';import Footer from '@/components/Footer';import {StoreProvider} from '@/context/StoreContext';
export const metadata:Metadata={title:'Daniel Styles | Fashion in Kenya',description:'Shop clothes, shoes and everyday style at Daniel Styles Kenya.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><StoreProvider><Header/><main>{children}</main><Footer/></StoreProvider></body></html>}
