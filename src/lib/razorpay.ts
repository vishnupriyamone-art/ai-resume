// Server-only — secret key never goes to browser
import Razorpay from 'razorpay'

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export const PLANS = {
  free: { name: 'Free', resumes: 1, templates: 3, pdf: false, ai: false },
  pro_monthly: {
    name: 'Pro Monthly',
    resumes: Infinity,
    templates: Infinity,
    pdf: true,
    ai: true,
    amount: 9900, // ₹99 in paise
    description: 'Pro Monthly Plan - ₹99/month',
  },
  pro_yearly: {
    name: 'Pro Yearly',
    resumes: Infinity,
    templates: Infinity,
    pdf: true,
    ai: true,
    amount: 99900, // ₹999 in paise
    description: 'Pro Yearly Plan - ₹999/year',
  },
  lifetime: {
    name: 'Lifetime',
    resumes: Infinity,
    templates: Infinity,
    pdf: true,
    ai: true,
    amount: 199900, // ₹1999 in paise
    description: 'Lifetime Plan - ₹1999 one-time',
  },
}

export type PlanKey = keyof typeof PLANS
