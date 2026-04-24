import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Check user has pro plan before allowing AI features
    const { data: sub } = await supabase
      .from('subscriptions')
      .select('plan')
      .eq('user_id', user.id)
      .single()

    if (!sub || sub.plan === 'free') {
      return NextResponse.json({ error: 'Pro plan required' }, { status: 403 })
    }

    const { jobTitle, currentBullet, jobDescription } = await req.json()

    // Input validation
    if (!jobTitle || typeof jobTitle !== 'string' || jobTitle.length > 200) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY!,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 400,
        messages: [{
          role: 'user',
          content: `Improve this resume bullet point for a ${jobTitle} role. Make it strong, specific, and achievement-focused. Use action verbs. Keep it under 2 lines.

Current bullet: "${currentBullet}"
${jobDescription ? `Job description context: "${jobDescription.slice(0, 500)}"` : ''}

Return ONLY the improved bullet point, nothing else.`
        }]
      })
    })

    const data = await response.json()
    const improved = data.content?.[0]?.text?.trim()

    return NextResponse.json({ improved })
  } catch (err) {
    console.error('AI writing error:', err)
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 500 })
  }
}
