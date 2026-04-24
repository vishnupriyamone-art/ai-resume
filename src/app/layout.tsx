import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ResumeCraft — Build resumes that get you hired',
  description: 'AI-powered resume builder with 30+ professional templates. Create, customize, and download your perfect resume in minutes.',
  keywords: 'resume builder, CV maker, AI resume, professional resume, free resume',
  openGraph: {
    title: 'ResumeCraft',
    description: 'Build resumes that get you hired',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
