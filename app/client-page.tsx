'use client'

import { useState, useEffect } from 'react'
import { translations } from '../data/translations'
import { supabase } from '../lib/supabase'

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

  const t = translations[lang]
  const isRtl = lang === 'ar'

  const categories = ['All', 'Productivity', 'Design & Video', 'Development', 'AI & LLMs']

  // Fetch real-time votes from Supabase on load
  useEffect(() => {
    const fetchVotes = async () => {
      try {
        const { data, error } = await supabase.from('tool_votes').select('*')
        if (!error && data) {
          setTools(prevTools => 
            prevTools.map(tool => {
              const found = data.find((d: any) => d.tool_id === tool.id)
              return found ? { ...tool, votes: found.votes } : tool
            })
          )
        }
      } catch (err) {
        console.error('Error loading votes:', err)
      }
    }
    fetchVotes()
  }, [])

  const handleVote = async (id: string) => {
    const currentTool = tools.find(t => t.id === id)
    if (!currentTool) return

    const isVoted = votedTools.includes(id)
    const newVotes = isVoted ? currentTool.votes - 1 : currentTool.votes + 1

    // Optimistic UI update
    setTools(tools.map(t => t.id === id ? { ...t, votes: newVotes } : t))
    if (isVoted) {
      setVotedTools(votedTools.filter(toolId => toolId !== id))
    } else {
      setVotedTools([...votedTools, id])
    }

    // Update Supabase
    try {
      await supabase
        .from('tool_votes')
        .upsert({ tool_id: id, votes: newVotes }, { onConflict: 'tool_id' })
    } catch (err) {
      console.error('Error saving vote to Supabase:', err)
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

  // Open Tally popup modal
  const openTallyModal = () => {
    // @ts-ignore
    if (typeof window !== 'undefined' && window.Tally) {
      // @ts-ignore
      window.Tally.openPopup('5X2zON', {
        layout: 'modal',
        width: 500,
        overlay: true,
      })
    } else {
      window.open('https://tally.so/r/5X2zON', '_blank')
    }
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
            onClick={openTallyModal}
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
                    <span className="text-[11px] font-medium px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md notranslate" translate="no">
                      {tool.category}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md notranslate" translate="no">
                      {tool.pricing}
                    </span>
                  </div>
                  
                  <div className="flex items-start justify-between mb-1">
                    <a href={`/alternative/${tool.id}`} className="hover:underline">
                      <h3 className="text-lg font-semibold text-slate-900 notranslate" translate="no">{tool.name}</h3>
                    </a>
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
                    {t.replaces} <span className="text-slate-900 font-semibold notranslate" translate="no">{tool.replaces}</span>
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
                      <span key={i} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded notranslate" translate="no">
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
