import { NextRequest, NextResponse } from 'next/server'

// Stripe webhook disabled — using Razorpay instead
export async function POST(req: NextRequest) {
  return NextResponse.json({ message: 'Not in use' }, { status: 200 })
}
