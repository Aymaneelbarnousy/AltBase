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
        <script 
          defer 
          src="https://cloud.umami.is/script.js" 
          data-website-id="9ec8da90-51c8-44d5-bbc6-f315234215bb"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="font-bold text-xl text-indigo-600">AltBase</a>
            <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
              <a href="/" className="hover:text-indigo-600">Explore</a>
              <a href="#about" className="hover:text-indigo-600">About</a>
              <a 
                href="https://github.com/Aymaneelbarnousy/AltBase/issues/new?title=Suggest%20New%20Tool&body=Tool%20Name:%0AAlternative%20to:%0AWebsite%20URL:%0A%0A*(Note:%20Free%20submissions%20are%20reviewed%20by%20the%20maintainer.%20Want%20to%20feature%20your%20tool%20instantly?%20Contact%20us%20for%20sponsored%20placement!)*" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Submit Tool
              </a>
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
