// src/app/layout.tsx
import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'

export const metadata: Metadata = {
  title: 'Simple Next.js Website',
  description: 'Made with Next.js 15, TS, Tailwind',
}

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800">
        <Navbar />
        <main className="p-4">{children}</main>
      </body>
    </html>
  )
}

export default RootLayout
