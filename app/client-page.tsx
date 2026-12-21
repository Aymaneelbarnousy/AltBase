'use client'

import { useState } from 'react'
import { translations } from '../data/translations'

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

export default function ClientPage({ initialTools }: { initialTools: Tool[] }) {
  const [tools, setTools] = useState<Tool[]>(initialTools)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selfHostableOnly, setSelfHostableOnly] = useState(false)
  const [selectedToolsForCalc, setSelectedToolsForCalc] = useState<string[]>([])
  const [votedTools, setVotedTools] = useState<string[]>([])
  const [lang, setLang] = useState<'en' | 'fr' | 'ar' | 'de'>('en')

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    replaces: '',
    url: '',
    category: 'Productivity',
    description: '',
    pricing: 'Open Source / Free'
  })

  const t = translations[lang]
  const isRtl = lang === 'ar'

  const categories = ['All', 'Productivity', 'Design & Video', 'Development', 'AI & LLMs']

  const handleVote = (id: string) => {
    if (votedTools.includes(id)) {
      setTools(tools.map(t => t.id === id ? { ...t, votes: t.votes - 1 } : t))
      setVotedTools(votedTools.filter(toolId => toolId !== id))
    } else {
      setTools(tools.map(t => t.id === id ? { ...t, votes: t.votes + 1 } : t))
      setVotedTools([...votedTools, id])
    }
  }

  const toggleCalcTool = (id: string) => {
    if (selectedToolsForCalc.includes(id)) {
      setSelectedToolsForCalc(selectedToolsForCalc.filter(item => item !== id))
    } else {
      setSelectedToolsForCalc([...selectedToolsForCalc, id])
    }
  }

  const totalMonthlySaved = tools
    .filter(t => selectedToolsForCalc.includes(t.id))
    .reduce((sum, t) => sum + t.monthlyCostSaved, 0)

  const filteredTools = tools.filter((tool) => {
    const query = searchQuery.toLowerCase()
    const matchesSearch =
      tool.name.toLowerCase().includes(query) ||
      tool.replaces.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query) ||
      tool.tags.some(tag => tag.toLowerCase().includes(query))

    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory
    const matchesSelfHost = !selfHostableOnly || tool.selfHostable

    return matchesSearch && matchesCategory && matchesSelfHost
  })

  const handleSubmitTool = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <div className={`max-w-6xl mx-auto px-4 py-12 ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top Language Bar */}
      <div className="flex justify-end mb-6">
        <div className="inline-flex bg-white border border-slate-200 rounded-lg p-1 text-xs font-medium text-slate-600 shadow-xs">
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-md transition ${lang === 'en' ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
          >
            English
          </button>
          <button
            onClick={() => setLang('fr')}
            className={`px-3 py-1 rounded-md transition ${lang === 'fr' ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
          >
            Français
          </button>
          <button
            onClick={() => setLang('ar')}
            className={`px-3 py-1 rounded-md transition ${lang === 'ar' ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
          >
            العربية
          </button>
          <button
            onClick={() => setLang('de')}
            className={`px-3 py-1 rounded-md transition ${lang === 'de' ? 'bg-slate-900 text-white' : 'hover:bg-slate-50'}`}
          >
            Deutsch
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium mb-6 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          {t.badge}
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl mb-6">
          {t.title}
        </h1>
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          {t.subtitle}
        </p>

        {/* Action Buttons & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full px-4 py-3.5 ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'} bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-slate-900 text-sm transition`}
            />
            <svg
              className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-4 h-5 w-5 text-slate-400`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <button
            onClick={() => { setFormSubmitted(false); setIsModalOpen(true); }}
            className="w-full sm:w-auto bg-indigo-600 text-white font-medium px-6 py-3.5 rounded-xl hover:bg-indigo-700 transition text-sm shadow-sm"
          >
            {t.submitTool}
          </button>
        </div>

        {/* Category & Self-Host Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'All' ? t.all : cat === 'Productivity' ? t.productivity : cat === 'Design & Video' ? t.design : cat === 'Development' ? t.development : t.ai}
            </button>
          ))}
          <label className="flex items-center gap-2 ml-2 cursor-pointer bg-white border border-slate-200 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 transition">
            <input
              type="checkbox"
              checked={selfHostableOnly}
              onChange={(e) => setSelfHostableOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            {t.selfHostableOnly}
          </label>
        </div>
      </div>

      {/* Software Bill Savings Calculator Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 mb-16 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
        <div>
          <div className="text-xs uppercase tracking-wider text-indigo-400 font-semibold mb-1">Interactive Tool</div>
          <h3 className="text-xl font-semibold mb-2">{t.calcTitle}</h3>
          <p className="text-slate-400 text-sm max-w-lg">
            {t.calcSubtitle}
          </p>
        </div>
        <div className="bg-slate-800/80 backdrop-blur px-8 py-5 rounded-xl text-center border border-slate-700/60 min-w-[200px]">
          <div className="text-xs text-slate-400 uppercase font-medium tracking-wider mb-1">{t.estimatedSavings}</div>
          <div className="text-3xl font-bold text-emerald-400">${totalMonthlySaved * 12} <span className="text-xs font-normal text-slate-400">/year</span></div>
        </div>
      </div>

      {/* Tools Grid */}
      {filteredTools.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <p className="text-base font-medium">No tools found matching your criteria.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelfHostableOnly(false); }}
            className="mt-3 text-indigo-600 font-medium hover:underline text-xs uppercase tracking-wider"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const isSelectedForCalc = selectedToolsForCalc.includes(tool.id)
            const isVoted = votedTools.includes(tool.id)

            return (
              <div key={tool.id} className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-medium px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
                      {tool.category}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                      {tool.pricing}
                    </span>
                  </div>
                  
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-lg font-semibold text-slate-900">{tool.name}</h3>
                    <button
                      onClick={() => handleVote(tool.id)}
                      className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border transition ${
                        isVoted 
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-medium' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                      title="Upvote tool"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                      </svg>
                      {tool.votes}
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 mb-4 font-medium">
                    {t.replaces} <span className="text-slate-900 font-semibold">{tool.replaces}</span>
                  </p>
                  
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">{tool.description}</p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-5 text-[11px]">
                    {tool.selfHostable && (
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">Self-hosted</span>
                    )}
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{t.migration}: {tool.migrationDifficulty}</span>
                    {tool.tags.map((tag, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleCalcTool(tool.id)}
                      className={`flex-1 text-xs font-medium py-2 px-3 rounded-lg border transition ${
                        isSelectedForCalc
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {isSelectedForCalc ? t.addedVal : t.addVal}
                    </button>

                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center bg-slate-100 text-slate-900 font-medium py-2 rounded-lg hover:bg-slate-200 transition text-xs flex items-center justify-center gap-1"
                    >
                      <span>{t.visit}</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Submit Tool Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative text-left">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h3 className="text-xl font-semibold text-slate-900 mb-1">{t.submitTool}</h3>
            <p className="text-xs text-slate-500 mb-6">
              Suggest an open-source or free alternative. Submissions are reviewed before going live.
            </p>

            {formSubmitted ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-900 mb-1">Submission Received!</h4>
                <p className="text-xs text-slate-600 mb-6">Thank you for contributing. We will review your suggestion shortly.</p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-xl text-xs hover:bg-slate-800 transition"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTool} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Tool Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. OpenCut"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Replaces (Paid Tool)</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. CapCut"
                      value={formData.replaces}
                      onChange={(e) => setFormData({ ...formData, replaces: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white"
                    >
                      <option value="Productivity">Productivity</option>
                      <option value="Design & Video">Design & Video</option>
                      <option value="Development">Development</option>
                      <option value="AI & LLMs">AI & LLMs</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Website URL</label>
                  <input
                    type="url"
                    required
                    placeholder="https://..."
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Short Description</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Briefly describe the tool..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-medium py-3 rounded-xl text-sm hover:bg-indigo-700 transition shadow-sm"
                  >
                    Submit for Review
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-3">
                    Want instant featured placement? Contact us for sponsorship options.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="mt-32 border-t border-slate-200 pt-20 max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">{t.aboutTitle}</h2>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {t.aboutDesc}
        </p>
      </section>
    </div>
  )
}
