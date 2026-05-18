import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { hashPassword, verifyPassword, signToken, verifyToken } from '@/lib/auth'
import { v4 as uuidv4 } from 'uuid'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' })
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

const PLANS = {
  starter: { name: 'Starter', price: 4900, interval: 'month', features: ['Basic AI optimization','5 automation systems','Basic analytics','Email support'] },
  professional: { name: 'Professional', price: 19900, interval: 'month', features: ['Advanced industrial AI','25 optimization systems','Predictive analytics','Team collaboration','API access'] },
  enterprise: { name: 'Enterprise', price: 59900, interval: 'month', features: ['Unlimited optimization systems','Dedicated AI infrastructure','Autonomous automation','Priority support','Custom integrations'] },
}

function getCookie(req, name) {
  const c = req.headers.get('cookie') || ''
  const m = c.match(new RegExp('(?:^|; )' + name + '=([^;]*)'))
  return m ? decodeURIComponent(m[1]) : null
}

async function currentUser(req) {
  const tok = getCookie(req, 'dcaif_token')
  if (!tok) return null
  const payload = verifyToken(tok)
  if (!payload) return null
  const db = await getDb()
  return db.collection('users').findOne({ id: payload.id })
}

async function ensureSeed() {
  const db = await getDb()
  const users = db.collection('users')
  const exists = await users.findOne({ email: 'admin@dcaifauto.com' })
  if (!exists) {
    await users.insertOne({
      id: uuidv4(),
      email: 'admin@dcaifauto.com',
      name: 'DCAIF Administrator',
      passwordHash: await hashPassword('@Abc123456'),
      role: 'admin',
      plan: 'enterprise',
      createdAt: new Date(),
    })
  }
}

function j(data, status = 200) { return NextResponse.json(data, { status }) }

async function route(req, { params }) {
  await ensureSeed()
  const parts = params?.path || []
  const path = '/' + parts.join('/')
  const method = req.method
  const db = await getDb()

  try {
    // Health
    if (path === '/' || path === '') return j({ ok: true, service: 'DCAIFAuto API', version: '1.0' })

    // ---- AUTH ----
    if (path === '/auth/signup' && method === 'POST') {
      const { email, password, name } = await req.json()
      if (!email || !password) return j({ error: 'Missing fields' }, 400)
      const existing = await db.collection('users').findOne({ email })
      if (existing) return j({ error: 'Email already registered' }, 400)
      const user = {
        id: uuidv4(),
        email,
        name: name || email.split('@')[0],
        passwordHash: await hashPassword(password),
        role: 'user',
        plan: 'free',
        createdAt: new Date(),
      }
      await db.collection('users').insertOne(user)
      const token = signToken({ id: user.id, role: user.role, email })
      const res = j({ user: { id: user.id, email, name: user.name, role: user.role, plan: user.plan } })
      res.cookies.set('dcaif_token', token, { httpOnly: true, path: '/', maxAge: 7*86400 })
      return res
    }

    if (path === '/auth/login' && method === 'POST') {
      const { email, password } = await req.json()
      const user = await db.collection('users').findOne({ email })
      if (!user) return j({ error: 'Invalid credentials' }, 401)
      const ok = await verifyPassword(password, user.passwordHash)
      if (!ok) return j({ error: 'Invalid credentials' }, 401)
      const token = signToken({ id: user.id, role: user.role, email })
      const res = j({ user: { id: user.id, email, name: user.name, role: user.role, plan: user.plan } })
      res.cookies.set('dcaif_token', token, { httpOnly: true, path: '/', maxAge: 7*86400 })
      return res
    }

    if (path === '/auth/logout' && method === 'POST') {
      const res = j({ ok: true })
      res.cookies.set('dcaif_token', '', { path: '/', maxAge: 0 })
      return res
    }

    if (path === '/auth/me' && method === 'GET') {
      const u = await currentUser(req)
      if (!u) return j({ user: null })
      return j({ user: { id: u.id, email: u.email, name: u.name, role: u.role, plan: u.plan } })
    }

    // ---- STRIPE ----
    if (path === '/stripe/checkout' && method === 'POST') {
      const { planId } = await req.json()
      const plan = PLANS[planId]
      if (!plan) return j({ error: 'Invalid plan' }, 400)
      const u = await currentUser(req)
      const session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'usd',
            product_data: { name: `DCAIFAuto ${plan.name} Plan`, description: plan.features.join(' • ') },
            unit_amount: plan.price,
            recurring: { interval: plan.interval },
          },
          quantity: 1,
        }],
        success_url: `${BASE_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${BASE_URL}/pricing?canceled=1`,
        customer_email: u?.email,
        metadata: { planId, userId: u?.id || 'guest' },
      })
      return j({ url: session.url, id: session.id })
    }

    if (path === '/stripe/session' && method === 'GET') {
      const url = new URL(req.url)
      const sid = url.searchParams.get('id')
      if (!sid) return j({ error: 'Missing id' }, 400)
      const s = await stripe.checkout.sessions.retrieve(sid)
      // Persist subscription
      if (s.metadata?.userId && s.metadata.userId !== 'guest' && s.payment_status === 'paid') {
        await db.collection('users').updateOne({ id: s.metadata.userId }, { $set: { plan: s.metadata.planId, stripeCustomerId: s.customer } })
        await db.collection('subscriptions').insertOne({
          id: uuidv4(), userId: s.metadata.userId, planId: s.metadata.planId,
          stripeSessionId: s.id, status: 'active', amount: s.amount_total, createdAt: new Date(),
        })
      }
      return j({ session: { id: s.id, status: s.status, payment_status: s.payment_status, amount_total: s.amount_total, customer_email: s.customer_details?.email, plan: s.metadata?.planId } })
    }

    // ---- ANALYTICS (synthetic but realistic) ----
    if (path === '/analytics/overview' && method === 'GET') {
      const now = Date.now()
      const series = Array.from({ length: 30 }, (_, i) => {
        const d = new Date(now - (29 - i) * 86400000)
        return {
          date: d.toISOString().slice(5, 10),
          efficiency: 78 + Math.sin(i / 3) * 6 + (i * 0.35),
          energy: 92 - Math.cos(i / 4) * 8 - (i * 0.12),
          throughput: 60 + (i * 1.2) + Math.sin(i / 2) * 5,
          predictions: 100 + Math.cos(i / 5) * 15 + (i * 0.8),
        }
      })
      const systems = [
        { name: 'Cooling Loop A', status: 'optimal', efficiency: 96.4, savings: 18200 },
        { name: 'HVAC Cluster 7', status: 'optimal', efficiency: 94.1, savings: 14800 },
        { name: 'Chiller Array 3', status: 'tuning', efficiency: 88.7, savings: 9200 },
        { name: 'Substation North', status: 'optimal', efficiency: 92.0, savings: 11400 },
        { name: 'Manufacturing Line 12', status: 'alert', efficiency: 81.2, savings: 4100 },
      ]
      const kpis = {
        avgEfficiency: 92.6,
        energySaved: 2_840_000,
        co2Offset: 1_280,
        autonomyHours: 184_200,
        activeSystems: 247,
        predictions: 18_492,
      }
      const decisions = Array.from({ length: 12 }, (_, i) => ({
        id: uuidv4(),
        system: ['HVAC Cluster 7','Cooling Loop A','Chiller 3','Substation North','Line 12'][i % 5],
        action: ['Adjusted setpoint','Optimized flow','Pre-cooled zone','Load shift','Predictive maintenance'][i % 5],
        impact: `+${(2 + Math.random() * 6).toFixed(1)}% efficiency`,
        time: `${i + 1}m ago`,
      }))
      return j({ series, systems, kpis, decisions })
    }

    if (path === '/admin/users' && method === 'GET') {
      const u = await currentUser(req)
      if (!u || u.role !== 'admin') return j({ error: 'Forbidden' }, 403)
      const users = await db.collection('users').find({}).project({ passwordHash: 0 }).toArray()
      const subs = await db.collection('subscriptions').find({}).toArray()
      const revenue = subs.reduce((a, b) => a + (b.amount || 0), 0)
      return j({ users, subs, revenue })
    }

    return j({ error: 'Not found', path }, 404)
  } catch (e) {
    console.error('API error', e)
    return j({ error: e.message }, 500)
  }
}

export const GET = route
export const POST = route
export const PUT = route
export const DELETE = route
export const PATCH = route
