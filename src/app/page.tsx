import dynamic from 'next/dynamic'
import Link from 'next/link'

const Hero3D = dynamic(() => import('@/components/Hero3D'), { ssr: false })

const features = [
  { icon: 'AI', color: 'rgba(124,58,237,.2)', textColor: '#a78bfa', title: 'AI writing assistant', desc: 'Auto-generate bullet points tailored to any job description in seconds.' },
  { icon: 'PDF', color: 'rgba(14,165,233,.15)', textColor: '#38bdf8', title: 'One-click PDF export', desc: 'Pixel-perfect, ATS-friendly export. Download instantly.' },
  { icon: '30+', color: 'rgba(16,185,129,.15)', textColor: '#34d399', title: 'Premium templates', desc: 'Designed by hiring experts. Stand out from hundreds of applicants.' },
  { icon: '⚡', color: 'rgba(244,114,182,.15)', textColor: '#f472b6', title: 'Real-time preview', desc: 'See every change instantly. No refreshing, no waiting.' },
]

const plans = [
  { name: 'Free', price: '$0', period: '/mo', features: ['1 resume', '3 templates', 'PNG export', 'Basic editor'], hot: false },
  { name: 'Pro', price: '$9', period: '/mo', features: ['Unlimited resumes', 'All 30+ templates', 'PDF export', 'AI writing', 'Priority support'], hot: true },
  { name: 'Lifetime', price: '$49', period: ' once', features: ['Everything in Pro', 'Pay once, forever', 'Future templates free', 'Early access features'], hot: false },
]

export default function HomePage() {
  return (
    <main style={{ background: '#050510', minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 40px' }}>
        <span style={{ fontSize: 20, fontWeight: 600, background: 'linear-gradient(135deg,#a78bfa,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ResumeCraft
        </span>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/login" style={{ padding: '8px 20px', fontSize: 13, color: 'rgba(255,255,255,.7)', textDecoration: 'none' }}>Log in</Link>
          <Link href="/signup" style={{ padding: '8px 20px', fontSize: 13, background: 'linear-gradient(135deg,#7c3aed,#2563eb)', borderRadius: 50, color: '#fff', textDecoration: 'none' }}>
            Get started free
          </Link>
        </div>
      </nav>

      {/* 3D Hero */}
      <div style={{ position: 'relative' }}>
        <Hero3D />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', zIndex: 10, pointerEvents: 'none', width: '100%' }}>
          <h1 style={{ fontSize: 'clamp(32px,5vw,58px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: -1, background: 'linear-gradient(135deg,#a78bfa,#38bdf8,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ResumeCraft
          </h1>
          <p style={{ fontSize: 'clamp(18px,3vw,32px)', fontWeight: 500, color: 'rgba(255,255,255,.85)', marginTop: 8 }}>
            Build resumes that get you hired
          </p>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,.45)', marginTop: 12 }}>AI-powered · 30+ templates · Free to start</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 28, pointerEvents: 'all' }}>
            <Link href="/signup" style={{ padding: '13px 30px', background: 'linear-gradient(135deg,#7c3aed,#2563eb)', borderRadius: 50, color: '#fff', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              Build my resume — free
            </Link>
            <Link href="#features" style={{ padding: '13px 30px', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.15)', borderRadius: 50, color: '#fff', fontSize: 14, textDecoration: 'none' }}>
              See how it works
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: '#0a0a1a', borderBottom: '1px solid rgba(255,255,255,.06)', padding: '20px 40px', display: 'flex', gap: 48, justifyContent: 'center', flexWrap: 'wrap' }}>
        {[['50K+','Resumes created','#a78bfa'],['94%','Interview rate','#38bdf8'],['30+','Templates','#34d399'],['4.9★','User rating','#f472b6']].map(([n,l,c])=>(
          <div key={l} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 600, color: c as string }}>{n}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,.35)', marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div id="features" style={{ maxWidth: 900, margin: '0 auto', padding: '72px 24px' }}>
        <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 600, marginBottom: 8 }}>Everything you need</h2>
        <p style={{ textAlign: 'center', fontSize: 15, color: 'rgba(255,255,255,.4)', marginBottom: 48 }}>Professional tools that used to cost hundreds — free.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 20 }}>
          {features.map(f => (
            <div key={f.title} style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 16, padding: 24, transition: 'border-color .2s' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: f.color, color: f.textColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>{f.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#e2e8f0', marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ background: '#080814', padding: '72px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 32, fontWeight: 600, marginBottom: 8 }}>Simple pricing</h2>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,.4)', marginBottom: 48 }}>Start free. Upgrade when you are ready.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 16, maxWidth: 720, margin: '0 auto' }}>
          {plans.map(p => (
            <div key={p.name} style={{ border: p.hot ? '2px solid #7c3aed' : '1px solid rgba(255,255,255,.1)', borderRadius: 20, padding: '32px 24px', background: p.hot ? 'rgba(124,58,237,.08)' : 'transparent', textAlign: 'left' }}>
              {p.hot && <div style={{ display: 'inline-block', fontSize: 10, background: '#7c3aed', color: '#fff', padding: '3px 10px', borderRadius: 20, marginBottom: 10 }}>Most popular</div>}
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', marginBottom: 8 }}>{p.name}</div>
              <div style={{ fontSize: 36, fontWeight: 600 }}>{p.price}<span style={{ fontSize: 14, color: 'rgba(255,255,255,.4)' }}>{p.period}</span></div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,.45)', marginTop: 20, lineHeight: 2.2 }}>
                {p.features.map(f => <div key={f}>✓ {f}</div>)}
              </div>
              <Link href="/signup" style={{ display: 'block', marginTop: 24, padding: '11px 0', background: p.hot ? 'linear-gradient(135deg,#7c3aed,#2563eb)' : 'rgba(255,255,255,.08)', border: p.hot ? 'none' : '1px solid rgba(255,255,255,.15)', borderRadius: 50, color: '#fff', fontSize: 13, textDecoration: 'none', textAlign: 'center' }}>
                Get started
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#03030d', padding: '32px 24px', textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,.2)' }}>
        <div style={{ marginBottom: 12, display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/privacy" style={{ color: 'rgba(255,255,255,.3)', textDecoration: 'none' }}>Privacy</Link>
          <Link href="/terms" style={{ color: 'rgba(255,255,255,.3)', textDecoration: 'none' }}>Terms</Link>
          <Link href="/contact" style={{ color: 'rgba(255,255,255,.3)', textDecoration: 'none' }}>Contact</Link>
        </div>
        ResumeCraft © {new Date().getFullYear()} — Built with Next.js + Supabase + Stripe
      </footer>
    </main>
  )
}
