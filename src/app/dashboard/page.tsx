import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: resumes } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  return (
    <div style={{ minHeight: '100vh', background: '#050510', padding: 32 }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 48 }}>
        <Link href="/" style={{ fontSize: 18, fontWeight: 600, background: 'linear-gradient(135deg,#a78bfa,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none' }}>
          ResumeCraft
        </Link>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.5)' }}>{user.email}</span>
          <Link href="/account" style={{ fontSize: 13, color: 'rgba(255,255,255,.6)', textDecoration: 'none' }}>Account</Link>
          <form action="/api/auth/signout" method="post">
            <button type="submit" style={{ fontSize: 13, color: 'rgba(255,255,255,.4)', background: 'none', border: 'none', cursor: 'pointer' }}>Sign out</button>
          </form>
        </div>
      </nav>

      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 26, fontWeight: 600 }}>My resumes</h1>
          <Link href="/builder/new" style={{ padding: '11px 24px', background: 'linear-gradient(135deg,#7c3aed,#2563eb)', borderRadius: 50, color: '#fff', fontSize: 13, fontWeight: 500, textDecoration: 'none' }}>
            + New resume
          </Link>
        </div>

        {resumes && resumes.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 20 }}>
            {resumes.map((r: any) => (
              <Link key={r.id} href={`/builder/${r.id}`} style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 16, padding: '20px 20px 16px', textDecoration: 'none', display: 'block', transition: 'border-color .2s' }}>
                <div style={{ height: 120, background: 'rgba(124,58,237,.1)', borderRadius: 8, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>📄</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: '#e2e8f0', marginBottom: 4 }}>{r.title || 'Untitled resume'}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,.3)' }}>Updated {new Date(r.updated_at).toLocaleDateString()}</div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px', color: 'rgba(255,255,255,.3)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📄</div>
            <p style={{ fontSize: 16, marginBottom: 24 }}>No resumes yet. Create your first one!</p>
            <Link href="/builder/new" style={{ padding: '12px 28px', background: 'linear-gradient(135deg,#7c3aed,#2563eb)', borderRadius: 50, color: '#fff', fontSize: 14, textDecoration: 'none' }}>
              Create my first resume
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
