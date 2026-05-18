import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'DCAIFAuto — Autonomous Industrial AI Optimization Platform',
  description: 'DCAIFAuto delivers autonomous AI control systems for industrial operations, energy efficiency, and predictive automation at enterprise scale.',
  keywords: 'industrial AI, autonomous control, energy optimization, predictive analytics, machine learning, enterprise automation',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-white text-slate-900 font-sans">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
