import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import ToolReviews from '../../../components/ToolReviews'

interface Comparison {
  summary: string
  pros: string[]
  cons: string[]
  verdict: string
}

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
  comparison?: Comparison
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
    title: `${tool.name} vs ${tool.replaces} — Best Open-Source Alternative`,
    description: `Compare ${tool.name} and ${tool.replaces}. See pros, cons, pricing, and community reviews.`,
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

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
          {tool.name} vs <span className="text-indigo-600">{tool.replaces}</span>
        </h1>
        <p className="text-lg text-slate-500 font-medium mb-6">
          Detailed comparison, pros, cons, and switching guide.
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

      {/* Comparison Section */}
      {tool.comparison && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Why switch from {tool.replaces} to {tool.name}?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed mb-6">
            {tool.comparison.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5">
              <h3 className="font-semibold text-emerald-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Pros of {tool.name}
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {tool.comparison.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span> {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5">
              <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                Limitations to Consider
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {tool.comparison.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">✕</span> {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 mb-2">Our Verdict</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{tool.comparison.verdict}</p>
          </div>
        </div>
      )}

      {/* Community Reviews Component */}
      <ToolReviews toolId={tool.id} />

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
