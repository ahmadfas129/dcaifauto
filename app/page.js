'use client'
import Nav from '@/components/site/Nav'
import Footer from '@/components/site/Footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Activity, Brain, Cpu, Gauge, LineChart as LineIcon, Network, Sparkles, Zap, ShieldCheck, ArrowRight, Check, Factory, BarChart3, Workflow } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer, Area, AreaChart, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const sparkData = Array.from({ length: 24 }, (_, i) => ({ x: i, y: 60 + Math.sin(i / 2.5) * 15 + i * 1.2 }))
const energyData = Array.from({ length: 12 }, (_, i) => ({ x: i, a: 70 + Math.sin(i / 2) * 10, b: 50 + Math.cos(i / 3) * 8 }))
const barData = Array.from({ length: 7 }, (_, i) => ({ d: ['Mo','Tu','We','Th','Fr','Sa','Su'][i], v: 40 + Math.random() * 50 }))

function FloatCard({ children, className = '' }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.06)] backdrop-blur-sm ${className}`}>{children}</div>
}

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute top-1/3 right-0 -translate-y-1/2 h-[520px] w-[520px] bg-blue-100/40 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
              <span className="relative flex h-2 w-2"><span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-blue-500" /><span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" /></span>
              Autonomous AI Control — Now in production at 247 sites
            </div>
            <h1 className="mt-6 text-[56px] leading-[1.05] tracking-tight font-semibold text-slate-900">
              Industrial AI that <span className="gradient-text">runs your plant</span> at peak efficiency.
            </h1>
            <p className="mt-6 text-lg text-slate-500 max-w-xl leading-relaxed">
              DCAIFAuto is an autonomous control platform that optimizes cooling, energy, and process operations in real time — reducing waste, predicting failures, and unlocking measurable ROI from day one.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Link href="/signup"><Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6 h-12 text-sm">Start free trial <ArrowRight className="ml-1.5 h-4 w-4" /></Button></Link>
              <Link href="/pricing"><Button variant="outline" className="rounded-full h-12 px-6 border-slate-300 text-sm">View pricing</Button></Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[['18%','avg. energy saved'],['99.9%','autonomy uptime'],['2.4M','optimizations/day']].map(([k,v]) => (
                <div key={k}><div className="text-2xl font-semibold text-slate-900">{k}</div><div className="text-xs text-slate-500 mt-1">{v}</div></div>
              ))}
            </div>
          </div>

          {/* Floating analytics composition */}
          <div className="relative h-[560px]">
            <FloatCard className="absolute top-0 right-0 w-[380px] p-5 animate-floaty">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-slate-500">System Efficiency</div>
                <div className="text-xs text-emerald-600 font-medium">+12.4%</div>
              </div>
              <div className="text-3xl font-semibold text-slate-900">92.6%</div>
              <div className="h-24 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparkData}>
                    <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3} /><stop offset="100%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient></defs>
                    <Area dataKey="y" stroke="#3B82F6" strokeWidth={2} fill="url(#g1)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </FloatCard>

            <FloatCard className="absolute top-44 left-0 w-[300px] p-5 animate-floaty" >
              <div className="flex items-center gap-2 text-xs text-slate-500"><Zap className="h-3.5 w-3.5 text-blue-500"/>Live AI Decisions</div>
              <div className="mt-3 space-y-2.5">
                {[['Cooling Loop A','+3.2% eff'],['HVAC Cluster 7','setpoint -1.8°C'],['Chiller 3','load shifted']].map(([s,a]) => (
                  <div key={s} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse-dot"/><span className="text-slate-700">{s}</span></div>
                    <span className="text-slate-500">{a}</span>
                  </div>
                ))}
              </div>
            </FloatCard>

            <FloatCard className="absolute bottom-12 right-6 w-[340px] p-5 animate-floaty">
              <div className="flex items-center justify-between">
                <div><div className="text-xs text-slate-500">Energy Consumption</div><div className="text-xl font-semibold text-slate-900 mt-1">2.84 GWh</div></div>
                <div className="text-xs text-slate-500">vs baseline</div>
              </div>
              <div className="h-20 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={energyData}>
                    <Line dataKey="a" stroke="#0F172A" strokeWidth={2} dot={false} />
                    <Line dataKey="b" stroke="#3B82F6" strokeWidth={2} dot={false} strokeDasharray="4 4" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </FloatCard>

            <FloatCard className="absolute bottom-0 left-8 w-[240px] p-4 animate-floaty">
              <div className="flex items-center gap-2"><Brain className="h-4 w-4 text-slate-700"/><div className="text-xs font-medium text-slate-700">AI Model</div></div>
              <div className="mt-2 text-[11px] text-slate-500">Reinforcement Learning v4.2</div>
              <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-slate-900" style={{ width: '87%' }}/></div>
              <div className="mt-1.5 flex justify-between text-[10px] text-slate-500"><span>Confidence</span><span>87%</span></div>
            </FloatCard>
          </div>
        </div>

        {/* logo row */}
        <div className="max-w-7xl mx-auto px-6 pb-12">
          <div className="text-center text-xs uppercase tracking-widest text-slate-400">Trusted by industrial leaders</div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-items-center opacity-60">
            {['NORDIC ENERGY','HYPERSCALE','DELTA THERMAL','VOLTA OPS','MERIDIAN','PRIMAX'].map(n => (
              <div key={n} className="text-sm tracking-[0.2em] font-semibold text-slate-500">{n}</div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM */}
      <section id="platform" className="py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold">The Platform</div>
            <h2 className="mt-3 text-4xl tracking-tight font-semibold text-slate-900">One autonomous brain for every system you operate.</h2>
            <p className="mt-4 text-slate-500 text-lg">From cooling and HVAC to power distribution and process control — DCAIFAuto learns your operation and continuously optimizes for efficiency, throughput, and resilience.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { icon: Brain, t: 'Autonomous AI Optimization', d: 'Reinforcement-learning agents operate plant systems 24/7, adapting to real-time conditions and goals.' },
              { icon: Cpu, t: 'Industrial Intelligence', d: 'Unified models across HVAC, chillers, substations, manufacturing lines, and data centers.' },
              { icon: Zap, t: 'Energy Efficiency', d: 'Average 18% reduction in energy consumption — measurable from day one of deployment.' },
              { icon: Activity, t: 'Predictive Automation', d: 'Forecast failures days in advance and act preemptively with confidence-weighted decisions.' },
              { icon: Network, t: 'Machine Learning Infrastructure', d: 'Edge + cloud training pipelines, OPC-UA / MQTT / BACnet connectors, secure by default.' },
              { icon: ShieldCheck, t: 'AI Control Systems', d: 'Safety-bounded actions with human-in-the-loop approval and full audit trail.' },
            ].map(({ icon: Icon, t, d }) => (
              <Card key={t} className="p-6 border-slate-200 rounded-2xl card-elevated hover:shadow-lg transition-shadow">
                <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{t}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{d}</p>
                <div className="mt-5 text-xs font-medium text-blue-600 inline-flex items-center gap-1">Learn more <ArrowRight className="h-3.5 w-3.5" /></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS / split feature */}
      <section id="solutions" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Operational Analytics</div>
            <h2 className="mt-3 text-4xl tracking-tight font-semibold text-slate-900">See every system. Optimize every cycle.</h2>
            <p className="mt-4 text-slate-500 leading-relaxed">Real-time dashboards aggregate millions of telemetry points into a single operational view. Identify drift, validate ROI, and approve autonomous actions — all in one place.</p>
            <ul className="mt-6 space-y-3">
              {['Live KPI streams across 247 active systems','Closed-loop ROI tracking per intervention','Confidence-scored model recommendations','Granular audit logs for every action'].map(x => (
                <li key={x} className="flex items-start gap-3 text-sm text-slate-700"><Check className="h-4 w-4 text-blue-600 mt-0.5"/>{x}</li>
              ))}
            </ul>
          </div>
          <FloatCard className="p-6">
            <div className="flex items-center justify-between">
              <div><div className="text-xs text-slate-500">Weekly Optimization Volume</div><div className="text-2xl font-semibold text-slate-900 mt-1">18,492 decisions</div></div>
              <BarChart3 className="h-5 w-5 text-slate-400"/>
            </div>
            <div className="h-56 mt-4">
              <ResponsiveContainer>
                <BarChart data={barData}>
                  <XAxis dataKey="d" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false}/>
                  <YAxis hide />
                  <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }}/>
                  <Bar dataKey="v" fill="#0F172A" radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
              {[['Efficiency','+12.4%'],['Energy','-18.2%'],['Throughput','+9.1%']].map(([k,v])=> (
                <div key={k} className="p-3 rounded-xl bg-slate-50"><div className="text-slate-500">{k}</div><div className="text-slate-900 font-semibold mt-0.5">{v}</div></div>
              ))}
            </div>
          </FloatCard>
        </div>
      </section>

      {/* Workflow / Enterprise automation */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Enterprise Automation</div>
          <h2 className="mt-3 text-4xl tracking-tight font-semibold text-slate-900 max-w-2xl">A workflow that learns, decides, and acts — continuously.</h2>
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            {[
              { i: Factory, t: 'Connect', d: 'OPC-UA, BACnet, MQTT, REST. Edge gateways deploy in hours.' },
              { i: Brain, t: 'Learn', d: 'Models train on your operational data — no synthetic baselines.' },
              { i: Workflow, t: 'Decide', d: 'Safety-bounded actions with confidence + human-in-the-loop.' },
              { i: Gauge, t: 'Optimize', d: 'Continuous closed-loop control with measurable ROI.' },
            ].map(({i: Icon, t, d}, idx) => (
              <div key={t} className="relative">
                <div className="text-7xl font-bold text-slate-100">0{idx+1}</div>
                <div className="-mt-10 relative">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm"><Icon className="h-5 w-5 text-slate-900"/></div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{t}</h3>
                  <p className="mt-1 text-sm text-slate-500">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs uppercase tracking-widest text-blue-400 font-semibold">Customer Outcomes</div>
          <h2 className="mt-3 text-4xl tracking-tight font-semibold max-w-2xl">Results that compound, week over week.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { q: 'DCAIFAuto reduced our data center PUE by 14% in the first quarter — with zero downtime.', a: 'M. Andersen', r: 'VP Operations, Nordic Energy' },
              { q: 'Predictive interventions caught three chiller failures before they happened. Saved us a full shutdown.', a: 'R. Kapoor', r: 'Plant Manager, Meridian Industrial' },
              { q: 'The autonomy is the differentiator. We approve policies, the system runs everything else.', a: 'L. Tanaka', r: 'CTO, Hyperscale Cloud' },
            ].map((t, i) => (
              <Card key={i} className="bg-slate-800/40 border-slate-700 rounded-2xl p-6 text-white">
                <Sparkles className="h-5 w-5 text-blue-400"/>
                <p className="mt-4 text-base leading-relaxed text-slate-200">“{t.q}”</p>
                <div className="mt-6 pt-6 border-t border-slate-700"><div className="font-semibold">{t.a}</div><div className="text-xs text-slate-400">{t.r}</div></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold">Pricing</div>
          <h2 className="mt-3 text-4xl tracking-tight font-semibold text-slate-900">Start optimizing in minutes.</h2>
          <p className="mt-3 text-slate-500">Choose the plan that scales with your operations.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-6 text-left">
            {[
              { name: 'Starter', price: 49, hi: false, f: ['Basic AI optimization','5 automation systems','Basic analytics','Email support'] },
              { name: 'Professional', price: 199, hi: true, f: ['Advanced industrial AI','25 optimization systems','Predictive analytics','Team collaboration','API access'] },
              { name: 'Enterprise', price: 599, hi: false, f: ['Unlimited optimization systems','Dedicated AI infrastructure','Autonomous automation','Priority support','Custom integrations'] },
            ].map(p => (
              <Card key={p.name} className={`p-6 rounded-2xl ${p.hi ? 'border-slate-900 ring-2 ring-slate-900' : 'border-slate-200'}`}>
                {p.hi && <div className="inline-block text-[10px] font-semibold bg-slate-900 text-white px-2 py-1 rounded-full mb-3">MOST POPULAR</div>}
                <div className="text-sm font-semibold text-slate-700">{p.name}</div>
                <div className="mt-2 text-4xl font-semibold text-slate-900">${p.price}<span className="text-base font-normal text-slate-500">/mo</span></div>
                <ul className="mt-6 space-y-2 text-sm text-slate-600">{p.f.map(x => <li key={x} className="flex gap-2"><Check className="h-4 w-4 text-blue-600 mt-0.5"/>{x}</li>)}</ul>
                <Link href="/pricing"><Button className={`mt-6 w-full rounded-full ${p.hi ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-white border border-slate-300 text-slate-900 hover:bg-slate-50'}`}>Choose {p.name}</Button></Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-xs uppercase tracking-widest text-blue-600 font-semibold text-center">FAQ</div>
          <h2 className="mt-3 text-4xl tracking-tight font-semibold text-slate-900 text-center">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-10">
            {[
              { q: 'How quickly can DCAIFAuto deploy?', a: 'Most sites connect within hours via OPC-UA, BACnet, or MQTT. First optimization recommendations typically arrive within 48 hours.' },
              { q: 'Is autonomous control safe?', a: 'Every action is bounded by safety envelopes you define. You can require human approval for any class of decision, with full audit logging.' },
              { q: 'What data do you need?', a: 'Time-series telemetry from your existing SCADA / BMS / MES. We do not require any proprietary baselines.' },
              { q: 'How is ROI measured?', a: 'We baseline pre-deployment and continuously attribute savings per intervention. Reports are exportable for finance.' },
            ].map(x => (
              <AccordionItem key={x.q} value={x.q} className="border-slate-200">
                <AccordionTrigger className="text-left hover:no-underline text-slate-900 font-medium">{x.q}</AccordionTrigger>
                <AccordionContent className="text-slate-500">{x.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-slate-900 text-white p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-dot opacity-10"/>
            <div className="relative">
              <h2 className="text-4xl tracking-tight font-semibold max-w-2xl">Ready to put your operations on autopilot?</h2>
              <p className="mt-3 text-slate-300 max-w-xl">Start a free pilot. Measurable ROI in 30 days or you don’t pay.</p>
              <div className="mt-8 flex gap-3">
                <Link href="/signup"><Button className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-6 h-12">Start free trial <ArrowRight className="ml-1.5 h-4 w-4"/></Button></Link>
                <Link href="/pricing"><Button variant="outline" className="rounded-full h-12 px-6 border-slate-600 bg-transparent text-white hover:bg-slate-800">See pricing</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
