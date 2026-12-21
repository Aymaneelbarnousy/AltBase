import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AltBase — Discover Free & Open-Source Software Alternatives',
  description: 'Find free, open-source, and cost-saving alternatives to expensive proprietary software.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* 
          Privacy-friendly Analytics Script Placeholder (e.g. Umami, Plausible, or Google Analytics).
          Replace data-website-id and src with your actual analytics provider when ready.
        */}
        <script 
          defer 
          src="https://analytics.example.com/script.js" 
          data-website-id="YOUR_WEBSITE_ID_HERE"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="font-bold text-xl text-indigo-600">AltBase</a>
            <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
              <a href="/" className="hover:text-indigo-600">Explore</a>
              <a href="#about" className="hover:text-indigo-600">About</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">Submit Tool</a>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t bg-white py-8 mt-16 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} AltBase. Built to save your wallet.</p>
        </footer>
      </body>
    </html>
  )
}
