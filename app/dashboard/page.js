'use client'
import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, Brain, Cpu, Gauge, Zap, TrendingUp, Leaf } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, Area, AreaChart, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts'

function Stat({ icon: Icon, label, value, delta, accent }) {
  return (
    <Card className="p-5 rounded-2xl border-slate-200">
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">{label}</div>
        <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${accent || 'bg-slate-900 text-white'}`}><Icon className="h-4 w-4"/></div>
      </div>
      <div className="mt-3 text-2xl font-semibold text-slate-900">{value}</div>
      {delta && <div className="mt-1 text-xs text-emerald-600 font-medium">{delta}</div>}
    </Card>
  )
}

export default function Dashboard() {
  const [d, setD] = useState(null)
  useEffect(() => { fetch('/api/analytics/overview').then(r=>r.json()).then(setD) }, [])
  if (!d) return <div className="text-slate-400">Loading analytics…</div>

  const pieData = [
    { name: 'Cooling', value: 38, color: '#0F172A' },
    { name: 'HVAC', value: 27, color: '#3B82F6' },
    { name: 'Power', value: 21, color: '#64748B' },
    { name: 'Process', value: 14, color: '#CBD5E1' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Operations Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Real-time autonomous AI control across your industrial systems.</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Stat icon={Gauge} label="Avg. Efficiency" value={d.kpis.avgEfficiency + '%'} delta="+12.4% MoM" />
        <Stat icon={Zap} label="Energy Saved" value={(d.kpis.energySaved/1e6).toFixed(2) + ' GWh'} delta="+18.2%" accent="bg-blue-600 text-white" />
        <Stat icon={Leaf} label="CO₂ Offset" value={d.kpis.co2Offset + ' t'} delta="+6.1%" />
        <Stat icon={Brain} label="Autonomy Hrs" value={(d.kpis.autonomyHours/1000).toFixed(1)+'k'} delta="+22%" />
        <Stat icon={Cpu} label="Active Systems" value={d.kpis.activeSystems} delta="+12" />
        <Stat icon={Activity} label="Predictions" value={d.kpis.predictions.toLocaleString()} delta="+8.4%" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5 rounded-2xl border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Efficiency & Energy</h3>
              <p className="text-xs text-slate-500">30-day rolling optimization performance</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-slate-900"/>Efficiency</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-500"/>Energy</span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={d.series}>
                <defs>
                  <linearGradient id="e1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0F172A" stopOpacity={0.18}/><stop offset="100%" stopColor="#0F172A" stopOpacity={0}/></linearGradient>
                  <linearGradient id="e2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3B82F6" stopOpacity={0.18}/><stop offset="100%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                <YAxis stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}/>
                <Area type="monotone" dataKey="efficiency" stroke="#0F172A" strokeWidth={2} fill="url(#e1)"/>
                <Area type="monotone" dataKey="energy" stroke="#3B82F6" strokeWidth={2} fill="url(#e2)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5 rounded-2xl border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">System Mix</h3>
          <p className="text-xs text-slate-500">Optimization distribution</p>
          <div className="h-56 mt-2">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {pieData.map((e,i)=><Cell key={i} fill={e.color}/>)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 text-xs">
            {pieData.map(p=>(
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{backgroundColor:p.color}}/><span className="text-slate-600">{p.name}</span></div>
                <span className="font-medium text-slate-900">{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5 rounded-2xl border-slate-200">
          <div className="flex items-center justify-between mb-4"><h3 className="text-base font-semibold text-slate-900">Active Systems</h3><Badge variant="outline" className="text-xs">{d.systems.length} running</Badge></div>
          <div className="space-y-3">
            {d.systems.map(s=>(
              <div key={s.name} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50">
                <div className={`h-2 w-2 rounded-full ${s.status==='optimal'?'bg-emerald-500':s.status==='tuning'?'bg-amber-500':'bg-rose-500'} animate-pulse-dot`}/>
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-900">{s.name}</div>
                  <div className="text-xs text-slate-500 capitalize">{s.status}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-900">{s.efficiency}%</div>
                  <div className="text-xs text-emerald-600">${s.savings.toLocaleString()} saved</div>
                </div>
                <div className="w-28 h-1.5 bg-white rounded-full overflow-hidden border border-slate-200"><div className="h-full bg-slate-900" style={{width:`${s.efficiency}%`}}/></div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 rounded-2xl border-slate-200">
          <div className="flex items-center justify-between mb-4"><h3 className="text-base font-semibold text-slate-900">AI Decisions</h3><TrendingUp className="h-4 w-4 text-emerald-500"/></div>
          <div className="space-y-3 max-h-[420px] overflow-auto">
            {d.decisions.map(x=>(
              <div key={x.id} className="text-xs border-l-2 border-blue-500 pl-3 py-1">
                <div className="font-medium text-slate-900">{x.system}</div>
                <div className="text-slate-500">{x.action}</div>
                <div className="flex justify-between mt-1"><span className="text-emerald-600 font-medium">{x.impact}</span><span className="text-slate-400">{x.time}</span></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
