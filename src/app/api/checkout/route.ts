import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { razorpay, PLANS, PlanKey } from '@/lib/razorpay'

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { plan } = await req.json()

    const validPlans: PlanKey[] = ['pro_monthly', 'pro_yearly', 'lifetime']
    if (!validPlans.includes(plan)) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }

    const selectedPlan = PLANS[plan as PlanKey] as any

    const order = await razorpay.orders.create({
      amount: selectedPlan.amount,
      currency: 'INR',
      receipt: `receipt_${user.id}_${Date.now()}`,
      notes: {
        userId: user.id,
        userEmail: user.email || '',
        plan: plan,
      },
    })

    return NextResponse.json({
      orderId: order.id,
      amount: selectedPlan.amount,
      currency: 'INR',
      keyId: process.env.RAZORPAY_KEY_ID,
      planName: selectedPlan.name,
      description: selectedPlan.description,
      userEmail: user.email,
    })
  } catch (err: any) {
    console.error('Razorpay checkout error:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
