'use client'
import { useState, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

type Section = 'personal' | 'experience' | 'education' | 'skills'

const TEMPLATES = [
  { id: 'modern', name: 'Modern', accent: '#7c3aed' },
  { id: 'executive', name: 'Executive', accent: '#0ea5e9' },
  { id: 'minimal', name: 'Minimal', accent: '#10b981' },
]

export default function BuilderPage() {
  const supabase = createClient()
  const previewRef = useRef<HTMLDivElement>(null)
  const [activeSection, setActiveSection] = useState<Section>('personal')
  const [template, setTemplate] = useState(TEMPLATES[0])
  const [saving, setSaving] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)

  const [resume, setResume] = useState({
    title: 'My Resume',
    personal: { name: '', email: '', phone: '', location: '', website: '', summary: '' },
    experience: [{ id: 1, company: '', role: '', period: '', bullets: [''] }],
    education: [{ id: 1, school: '', degree: '', year: '' }],
    skills: [''],
  })

  const update = (path: string, value: any) => {
    setResume(prev => {
      const clone = JSON.parse(JSON.stringify(prev))
      const keys = path.split('.')
      let obj: any = clone
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]]
      obj[keys[keys.length - 1]] = value
      return clone
    })
  }

  const saveResume = async () => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setSaving(false); return }
    await supabase.from('resumes').upsert({
      user_id: user.id,
      title: resume.title,
      content: resume,
      template: template.id,
      updated_at: new Date().toISOString(),
    })
    setSaving(false)
  }

  const improveWithAI = async (bullet: string, expIndex: number, bulletIndex: number) => {
    setAiLoading(true)
    try {
      const res = await fetch('/api/ai/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle: resume.experience[expIndex].role, currentBullet: bullet }),
      })
      const { improved, error } = await res.json()
      if (improved) {
        const exps = JSON.parse(JSON.stringify(resume.experience))
        exps[expIndex].bullets[bulletIndex] = improved
        update('experience', exps)
      }
      if (error === 'Pro plan required') alert('Upgrade to Pro to use AI writing!')
    } catch {}
    setAiLoading(false)
  }

  const exportPDF = async () => {
    const { default: jsPDF } = await import('jspdf')
    const { default: html2canvas } = await import('html2canvas')
    if (!previewRef.current) return
    const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true })
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
    const w = pdf.internal.pageSize.getWidth()
    const h = (canvas.height * w) / canvas.width
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h)
    pdf.save(`${resume.title || 'resume'}.pdf`)
  }

  const inputStyle = { width: '100%', padding: '9px 12px', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 8, color: '#fff', fontSize: 13, outline: 'none', marginBottom: 10 }
  const labelStyle = { fontSize: 11, color: 'rgba(255,255,255,.4)', display: 'block', marginBottom: 4 }

  return (
    <div style={{ minHeight: '100vh', background: '#050510', display: 'grid', gridTemplateColumns: '280px 1fr', gridTemplateRows: 'auto 1fr' }}>
      {/* Top bar */}
      <div style={{ gridColumn: '1/-1', display: 'flex', alignItems: 'center', gap: 16, padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,.07)', background: '#07071a' }}>
        <Link href="/dashboard" style={{ color: 'rgba(255,255,255,.5)', fontSize: 13, textDecoration: 'none' }}>← Dashboard</Link>
        <input value={resume.title} onChange={e => update('title', e.target.value)} style={{ ...inputStyle, width: 200, marginBottom: 0, fontSize: 14, fontWeight: 500 }} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => setTemplate(t)} style={{ padding: '6px 14px', borderRadius: 50, fontSize: 12, border: `1px solid ${template.id === t.id ? t.accent : 'rgba(255,255,255,.1)'}`, background: template.id === t.id ? `${t.accent}22` : 'transparent', color: template.id === t.id ? t.accent : 'rgba(255,255,255,.5)', cursor: 'pointer' }}>
              {t.name}
            </button>
          ))}
          <button onClick={saveResume} disabled={saving} style={{ padding: '7px 18px', borderRadius: 50, fontSize: 12, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)', color: '#fff', cursor: 'pointer' }}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button onClick={exportPDF} style={{ padding: '7px 18px', borderRadius: 50, fontSize: 12, background: 'linear-gradient(135deg,#7c3aed,#2563eb)', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 500 }}>
            Export PDF
          </button>
        </div>
      </div>

      {/* Left sidebar - form */}
      <div style={{ background: '#08081c', borderRight: '1px solid rgba(255,255,255,.07)', padding: 20, overflowY: 'auto', maxHeight: 'calc(100vh - 57px)' }}>
        {/* Section tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 24 }}>
          {(['personal','experience','education','skills'] as Section[]).map(s => (
            <button key={s} onClick={() => setActiveSection(s)} style={{ textAlign: 'left', padding: '9px 14px', borderRadius: 8, fontSize: 13, fontWeight: activeSection === s ? 500 : 400, background: activeSection === s ? 'rgba(124,58,237,.2)' : 'transparent', color: activeSection === s ? '#a78bfa' : 'rgba(255,255,255,.5)', border: 'none', cursor: 'pointer', textTransform: 'capitalize' }}>
              {s === 'personal' ? '👤 Personal info' : s === 'experience' ? '💼 Experience' : s === 'education' ? '🎓 Education' : '⚡ Skills'}
            </button>
          ))}
        </div>

        {/* Personal */}
        {activeSection === 'personal' && (
          <div>
            {[['name','Full name'],['email','Email'],['phone','Phone'],['location','Location'],['website','Website / LinkedIn']].map(([k,l])=>(
              <div key={k}>
                <label style={labelStyle}>{l}</label>
                <input value={(resume.personal as any)[k]} onChange={e => update(`personal.${k}`, e.target.value)} style={inputStyle} />
              </div>
            ))}
            <label style={labelStyle}>Professional summary</label>
            <textarea value={resume.personal.summary} onChange={e => update('personal.summary', e.target.value)} rows={4} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />
          </div>
        )}

        {/* Experience */}
        {activeSection === 'experience' && (
          <div>
            {resume.experience.map((exp, i) => (
              <div key={exp.id} style={{ marginBottom: 24, padding: 14, background: 'rgba(255,255,255,.03)', borderRadius: 10, border: '1px solid rgba(255,255,255,.06)' }}>
                <div style={{ fontSize: 12, color: '#a78bfa', marginBottom: 10, fontWeight: 500 }}>Position {i + 1}</div>
                {[['role','Job title'],['company','Company'],['period','Period (e.g. 2022–2024)']].map(([k,l])=>(
                  <div key={k}>
                    <label style={labelStyle}>{l}</label>
                    <input value={(exp as any)[k]} onChange={e => { const exps = [...resume.experience]; (exps[i] as any)[k] = e.target.value; update('experience', exps) }} style={inputStyle} />
                  </div>
                ))}
                <label style={labelStyle}>Bullet points</label>
                {exp.bullets.map((b, bi) => (
                  <div key={bi} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                    <input value={b} onChange={e => { const exps = JSON.parse(JSON.stringify(resume.experience)); exps[i].bullets[bi] = e.target.value; update('experience', exps) }} style={{ ...inputStyle, marginBottom: 0, flex: 1 }} placeholder="Describe an achievement…" />
                    <button onClick={() => improveWithAI(b, i, bi)} disabled={aiLoading} style={{ padding: '0 10px', background: 'rgba(124,58,237,.25)', border: '1px solid rgba(124,58,237,.4)', borderRadius: 6, color: '#a78bfa', fontSize: 11, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                      {aiLoading ? '…' : 'AI ✨'}
                    </button>
                  </div>
                ))}
                <button onClick={() => { const exps = JSON.parse(JSON.stringify(resume.experience)); exps[i].bullets.push(''); update('experience', exps) }} style={{ fontSize: 12, color: 'rgba(255,255,255,.35)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginTop: 4 }}>+ Add bullet</button>
              </div>
            ))}
            <button onClick={() => update('experience', [...resume.experience, { id: Date.now(), company: '', role: '', period: '', bullets: [''] }])} style={{ width: '100%', padding: '9px', borderRadius: 8, border: '1px dashed rgba(255,255,255,.15)', background: 'none', color: 'rgba(255,255,255,.4)', fontSize: 13, cursor: 'pointer' }}>+ Add position</button>
          </div>
        )}

        {/* Education */}
        {activeSection === 'education' && (
          <div>
            {resume.education.map((edu, i) => (
              <div key={edu.id} style={{ marginBottom: 16, padding: 14, background: 'rgba(255,255,255,.03)', borderRadius: 10, border: '1px solid rgba(255,255,255,.06)' }}>
                {[['school','School / University'],['degree','Degree & field'],['year','Graduation year']].map(([k,l])=>(
                  <div key={k}>
                    <label style={labelStyle}>{l}</label>
                    <input value={(edu as any)[k]} onChange={e => { const eds = [...resume.education]; (eds[i] as any)[k] = e.target.value; update('education', eds) }} style={inputStyle} />
                  </div>
                ))}
              </div>
            ))}
            <button onClick={() => update('education', [...resume.education, { id: Date.now(), school: '', degree: '', year: '' }])} style={{ width: '100%', padding: '9px', borderRadius: 8, border: '1px dashed rgba(255,255,255,.15)', background: 'none', color: 'rgba(255,255,255,.4)', fontSize: 13, cursor: 'pointer' }}>+ Add education</button>
          </div>
        )}

        {/* Skills */}
        {activeSection === 'skills' && (
          <div>
            <label style={labelStyle}>Skills (one per line)</label>
            <textarea value={resume.skills.join('\n')} onChange={e => update('skills', e.target.value.split('\n'))} rows={10} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} placeholder="JavaScript&#10;React&#10;Node.js&#10;Python…" />
          </div>
        )}
      </div>

      {/* Right - live preview */}
      <div style={{ background: '#0d0d1f', padding: 32, overflowY: 'auto', maxHeight: 'calc(100vh - 57px)', display: 'flex', justifyContent: 'center' }}>
        <div ref={previewRef} style={{ width: '100%', maxWidth: 680, background: '#fff', borderRadius: 8, padding: '40px 48px', color: '#111', fontFamily: 'Inter, sans-serif', boxShadow: `0 0 0 1px ${template.accent}33, 0 20px 60px rgba(0,0,0,.5)` }}>
          {/* Header */}
          <div style={{ borderBottom: `3px solid ${template.accent}`, paddingBottom: 20, marginBottom: 24 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: '#111', margin: 0 }}>{resume.personal.name || 'Your Name'}</h1>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8, fontSize: 12, color: '#666' }}>
              {resume.personal.email && <span>{resume.personal.email}</span>}
              {resume.personal.phone && <span>{resume.personal.phone}</span>}
              {resume.personal.location && <span>{resume.personal.location}</span>}
              {resume.personal.website && <span>{resume.personal.website}</span>}
            </div>
            {resume.personal.summary && <p style={{ marginTop: 12, fontSize: 13, color: '#444', lineHeight: 1.6 }}>{resume.personal.summary}</p>}
          </div>

          {/* Experience */}
          {resume.experience.some(e => e.company || e.role) && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, fontWeight: 700, color: template.accent, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Experience</h2>
              {resume.experience.map((exp, i) => (exp.company || exp.role) && (
                <div key={i} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div><span style={{ fontWeight: 600, fontSize: 14 }}>{exp.role}</span>{exp.company && <span style={{ color: '#666', fontSize: 13 }}> · {exp.company}</span>}</div>
                    <span style={{ fontSize: 12, color: '#888' }}>{exp.period}</span>
                  </div>
                  <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
                    {exp.bullets.filter(b => b).map((b, bi) => <li key={bi} style={{ fontSize: 13, color: '#444', lineHeight: 1.6, marginBottom: 3 }}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {resume.education.some(e => e.school) && (
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, fontWeight: 700, color: template.accent, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Education</h2>
              {resume.education.map((edu, i) => edu.school && (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div><span style={{ fontWeight: 600, fontSize: 14 }}>{edu.degree}</span>{edu.school && <span style={{ color: '#666', fontSize: 13 }}> · {edu.school}</span>}</div>
                  <span style={{ fontSize: 12, color: '#888' }}>{edu.year}</span>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {resume.skills.filter(s => s).length > 0 && (
            <div>
              <h2 style={{ fontSize: 13, fontWeight: 700, color: template.accent, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Skills</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {resume.skills.filter(s => s).map((skill, i) => (
                  <span key={i} style={{ padding: '4px 12px', background: `${template.accent}15`, border: `1px solid ${template.accent}30`, borderRadius: 50, fontSize: 12, color: template.accent, fontWeight: 500 }}>{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
