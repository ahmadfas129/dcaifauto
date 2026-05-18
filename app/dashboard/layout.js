'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import Logo from '@/components/site/Logo'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, Activity, BarChart3, Zap, Workflow, Bell, Settings, LogOut, ShieldCheck, Users, DollarSign } from 'lucide-react'

export default function DashLayout({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const path = usePathname()
  const isAdmin = path.startsWith('/admin')

  useEffect(() => {
    fetch('/api/auth/me').then(r=>r.json()).then(d => {
      if (!d.user) router.push('/login')
      else if (isAdmin && d.user.role !== 'admin') router.push('/dashboard')
      else { setUser(d.user); setLoading(false) }
    })
  }, [router, isAdmin])

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  const userLinks = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { href: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
    { href: '/dashboard/systems', icon: Workflow, label: 'Systems' },
    { href: '/dashboard/predictions', icon: Activity, label: 'Predictions' },
    { href: '/dashboard/billing', icon: DollarSign, label: 'Billing' },
    { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ]
  const adminLinks = [
    { href: '/admin', icon: LayoutDashboard, label: 'Overview' },
    { href: '/admin/users', icon: Users, label: 'Users' },
    { href: '/admin/revenue', icon: DollarSign, label: 'Revenue' },
    { href: '/admin/systems', icon: Workflow, label: 'Systems' },
    { href: '/admin/audit', icon: ShieldCheck, label: 'Audit Logs' },
  ]
  const links = isAdmin ? adminLinks : userLinks

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-400">Loading…</div>

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-5 border-b border-slate-200"><Link href="/"><Logo /></Link></div>
        <nav className="flex-1 p-3 space-y-1">
          {links.map(l => {
            const active = path === l.href
            return (
              <Link key={l.href} href={l.href} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                <l.icon className="h-4 w-4" />{l.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-3 border-t border-slate-200">
          <div className="px-3 py-2 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-semibold">{user?.name?.[0]?.toUpperCase()}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-slate-900 truncate">{user?.name}</div>
              <div className="text-xs text-slate-500 truncate">{user?.email}</div>
            </div>
          </div>
          <Button variant="ghost" onClick={logout} className="w-full justify-start gap-2 text-slate-600"><LogOut className="h-4 w-4"/>Sign out</Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="text-sm text-slate-500">{isAdmin ? 'Administration' : 'Workspace'} • <span className="text-slate-900 font-medium">{user?.plan || 'free'}</span> plan</div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon"><Bell className="h-4 w-4 text-slate-600"/></Button>
            {!isAdmin && <Link href="/pricing"><Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs h-9">Upgrade</Button></Link>}
          </div>
        </header>
        <div className="p-8">{children}</div>
      </main>
    </div>
  )
}
