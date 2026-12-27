import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'

interface Tool {
  id: string
  name: string
  category: string
  pricing: string
  replaces: string
  description: string
  url: string
  tags: string[]
  selfHostable: boolean
  migrationDifficulty: string
  monthlyCostSaved: number
  votes: number
}

function getTools(): Tool[] {
  const filePath = path.join(process.cwd(), 'data/tools.json')
  const fileData = fs.readFileSync(filePath, 'utf8')
  return JSON.parse(fileData).tools
}

export async function generateStaticParams() {
  const tools = getTools()
  return tools.map((tool) => ({
    id: tool.id,
  }))
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const tools = getTools()
  const tool = tools.find((t) => t.id === params.id)
  if (!tool) return {}

  return {
    title: `${tool.name} — Best Open-Source Alternative to ${tool.replaces}`,
    description: tool.description,
  }
}

export default function ToolDetailPage({ params }: { params: { id: string } }) {
  const tools = getTools()
  const tool = tools.find((t) => t.id === params.id)

  if (!tool) {
    notFound()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm">
        <a href="/" className="text-indigo-600 hover:underline">← Back to all alternatives</a>
      </div>

      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <span className="text-xs font-semibold px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">
            {tool.category}
          </span>
          <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            {tool.pricing}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">{tool.name}</h1>
        <p className="text-lg text-slate-500 font-medium mb-6">
          The best open-source & free alternative to <span className="text-indigo-600 font-semibold">{tool.replaces}</span>
        </p>

        <p className="text-slate-600 text-base leading-relaxed mb-8">{tool.description}</p>

        <div className="flex flex-wrap items-center gap-4 border-t pt-6">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 text-white font-medium px-6 py-3 rounded-xl hover:bg-slate-800 transition text-sm flex items-center gap-2"
          >
            <span>Visit Official Website</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
          <a
            href="/"
            className="border border-slate-300 text-slate-700 font-medium px-6 py-3 rounded-xl hover:bg-slate-50 transition text-sm"
          >
            Explore More Alternatives
          </a>
        </div>
      </div>

      {/* Specs Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <div className="bg-white border rounded-xl p-5 text-center">
          <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Self-Hostable</div>
          <div className="text-base font-bold text-slate-900">{tool.selfHostable ? 'Yes (Docker/Server)' : 'Cloud / Desktop App'}</div>
        </div>
        <div className="bg-white border rounded-xl p-5 text-center">
          <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Migration Difficulty</div>
          <div className="text-base font-bold text-slate-900">{tool.migrationDifficulty}</div>
        </div>
        <div className="bg-white border rounded-xl p-5 text-center">
          <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Estimated Savings</div>
          <div className="text-base font-bold text-emerald-600">${tool.monthlyCostSaved * 12} / year</div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tool.tags.map((tag, i) => (
          <span key={i} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-md">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
