'use client'
import Link from 'next/link'
import Logo from './Logo'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

export default function Nav() {
  const [user, setUser] = useState(null)
  useEffect(() => { fetch('/api/auth/me').then(r => r.json()).then(d => setUser(d.user)).catch(()=>{}) }, [])
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/"><Logo /></Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <Link className="hover:text-slate-900 transition" href="/#platform">Platform</Link>
          <Link className="hover:text-slate-900 transition" href="/#solutions">Solutions</Link>
          <Link className="hover:text-slate-900 transition" href="/pricing">Pricing</Link>
          <Link className="hover:text-slate-900 transition" href="/#faq">FAQ</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Link href={user.role === 'admin' ? '/admin' : '/dashboard'}>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-5">Open Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm text-slate-600 hover:text-slate-900 px-3">Sign in</Link>
              <Link href="/signup"><Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-5">Get started</Button></Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
