import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Narendra Bareddy | Senior Software Engineer',
  description: 'Experienced Software Engineer with 5+ years of expertise in Java, Spring Boot, Microservices, and RESTful APIs. Building scalable enterprise applications and distributed systems.',
  keywords: 'Narendra Bareddy, Software Engineer, Java Developer, Spring Boot, Microservices, Full Stack Developer, Backend Developer',
  authors: [{ name: 'Narendra Bareddy' }],
  openGraph: {
    title: 'Narendra Bareddy | Senior Software Engineer',
    description: 'Building Scalable Microservices and High Performance Enterprise Systems',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

// Made with Bob
