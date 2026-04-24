import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = req.headers.get('x-razorpay-signature')!

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(body)
      .digest('hex')

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    const event = JSON.parse(body)
    const supabase = createClient()

    if (event.event === 'payment.captured') {
      const payment = event.payload.payment.entity
      const userId = payment.notes?.userId
      const plan = payment.notes?.plan

      if (!userId || !plan) {
        return NextResponse.json({ error: 'Missing metadata' }, { status: 400 })
      }

      await supabase.from('subscriptions').upsert({
        user_id: userId,
        plan: plan,
        razorpay_payment_id: payment.id,
        razorpay_order_id: payment.order_id,
        status: 'active',
        updated_at: new Date().toISOString(),
      })
    }

    if (event.event === 'subscription.cancelled') {
      const subscription = event.payload.subscription.entity
      await supabase
        .from('subscriptions')
        .update({ plan: 'free', status: 'cancelled', updated_at: new Date().toISOString() })
        .eq('razorpay_order_id', subscription.id)
    }

    return NextResponse.json({ received: true })
  } catch (err: any) {
    console.error('Razorpay webhook error:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
