import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DigiTech TalentBridge',
  description: 'Workflow app for managing client projects and candidates',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link href="/" className="flex items-center px-2 py-2 text-xl font-bold">
                  Digitech TalentBridge
                </Link>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-blue-200"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-blue-200"
                  >
                    Projects
                  </Link>
                  <Link
                    href="/candidates"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-blue-200"
                  >
                    Candidates
                  </Link>
                  <Link
                    href="/pipeline"
                    className="inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-blue-200"
                  >
                    Pipeline
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 bg-white min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
