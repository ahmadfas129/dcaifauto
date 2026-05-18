'use client'
import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, DollarSign, Activity, ShieldCheck, Brain, Zap } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts'

export default function AdminOverview() {
  const [a, setA] = useState(null)
  const [adm, setAdm] = useState(null)
  useEffect(() => {
    fetch('/api/analytics/overview').then(r=>r.json()).then(setA)
    fetch('/api/admin/users').then(r=>r.json()).then(setAdm)
  }, [])
  if (!a) return <div className="text-slate-400">Loading…</div>

  const userCount = adm?.users?.length ?? '—'
  const revenue = adm?.revenue ? '$' + (adm.revenue/100).toLocaleString() : '$0'
  const stats = [
    { i: Users, l: 'Total Users', v: userCount, d: '+24 this week' },
    { i: DollarSign, l: 'MRR', v: revenue, d: '+12.4%' },
    { i: Brain, l: 'AI Predictions', v: a.kpis.predictions.toLocaleString(), d: '+8.4%' },
    { i: Activity, l: 'Active Systems', v: a.kpis.activeSystems, d: '+12' },
    { i: Zap, l: 'Energy Saved', v: (a.kpis.energySaved/1e6).toFixed(2)+' GWh', d: '+18%' },
    { i: ShieldCheck, l: 'Autonomy Uptime', v: '99.94%', d: '+0.02%' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Platform Administration</h1>
        <p className="text-sm text-slate-500 mt-1">Global health, revenue, and AI performance across all tenants.</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map(s=>(
          <Card key={s.l} className="p-5 rounded-2xl border-slate-200">
            <div className="flex items-center justify-between"><div className="text-xs text-slate-500">{s.l}</div><div className="h-8 w-8 rounded-lg bg-slate-900 text-white flex items-center justify-center"><s.i className="h-4 w-4"/></div></div>
            <div className="mt-3 text-2xl font-semibold text-slate-900">{s.v}</div>
            <div className="mt-1 text-xs text-emerald-600 font-medium">{s.d}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5 rounded-2xl border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">Revenue & AI Throughput</h3>
          <p className="text-xs text-slate-500">30-day platform-wide trends</p>
          <div className="h-72 mt-2">
            <ResponsiveContainer>
              <AreaChart data={a.series}>
                <defs><linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0F172A" stopOpacity={0.18}/><stop offset="100%" stopColor="#0F172A" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                <YAxis stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}/>
                <Area dataKey="predictions" stroke="#0F172A" strokeWidth={2} fill="url(#r1)"/>
                <Area dataKey="throughput" stroke="#3B82F6" strokeWidth={2} fill="transparent"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5 rounded-2xl border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">System Health</h3>
          <p className="text-xs text-slate-500">Daily efficiency distribution</p>
          <div className="h-72 mt-2">
            <ResponsiveContainer>
              <BarChart data={a.series.slice(-7)}>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}/>
                <Bar dataKey="efficiency" fill="#0F172A" radius={[6,6,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-5 rounded-2xl border-slate-200">
        <div className="flex items-center justify-between mb-4"><h3 className="text-base font-semibold text-slate-900">Recent Users</h3><Badge variant="outline">{userCount} total</Badge></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-xs text-slate-500 border-b border-slate-200"><th className="py-2">User</th><th>Email</th><th>Role</th><th>Plan</th><th>Joined</th></tr></thead>
            <tbody>
              {(adm?.users || []).slice(0, 10).map(u => (
                <tr key={u.id} className="border-b border-slate-100">
                  <td className="py-3 font-medium text-slate-900">{u.name}</td>
                  <td className="text-slate-600">{u.email}</td>
                  <td><Badge variant={u.role==='admin'?'default':'outline'} className={u.role==='admin'?'bg-slate-900':''}>{u.role}</Badge></td>
                  <td className="text-slate-600 capitalize">{u.plan}</td>
                  <td className="text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
