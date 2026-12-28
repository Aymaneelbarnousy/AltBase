'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

interface Review {
  id: string
  tool_id: string
  rating: number
  comment: string
  created_at: string
}

export default function ToolReviews({ toolId }: { toolId: string }) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState(false)

  useEffect(() => {
    fetchReviews()
  }, [toolId])

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('tool_id', toolId)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching reviews:', error)
      } else {
        setReviews(data || [])
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const { error } = await supabase
        .from('reviews')
        .insert([{ tool_id: toolId, rating, comment }])

      if (error) {
        alert('Error submitting review: ' + error.message)
      } else {
        setComment('')
        setRating(5)
        setSuccessMsg(true)
        fetchReviews()
        setTimeout(() => setSuccessMsg(false), 4000)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 'No ratings yet'

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs mb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Community Reviews</h2>
          <p className="text-sm text-slate-500">Real feedback from developers and creators</p>
        </div>
        <div className="bg-slate-50 border px-4 py-2 rounded-xl text-center">
          <div className="text-xs text-slate-400 uppercase font-semibold">Average Rating</div>
          <div className="text-lg font-bold text-indigo-600">
            {averageRating} {reviews.length > 0 && `★ (${reviews.length} reviews)`}
          </div>
        </div>
      </div>

      {/* Submit Review Form */}
      <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Leave a Review</h3>
        
        {successMsg && (
          <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs p-3 rounded-lg">
            Thank you! Your review has been published successfully.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Rating (1 to 5 Stars)</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
            >
              <option value={5}>★★★★★ (5 Stars)</option>
              <option value={4}>★★★★☆ (4 Stars)</option>
              <option value={3}>★★★☆☆ (3 Stars)</option>
              <option value={2}>★★☆☆☆ (2 Stars)</option>
              <option value={1}>★☆☆☆☆ (1 Star)</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-700 mb-1">Your Review / Experience</label>
          <textarea
            required
            rows={3}
            placeholder="How was your experience migrating to this tool?"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="bg-slate-900 text-white font-medium px-5 py-2.5 rounded-lg text-xs hover:bg-slate-800 transition shadow-xs"
        >
          {submitting ? 'Submitting...' : 'Post Review'}
        </button>
      </form>

      {/* Reviews List */}
      <div>
        {loading ? (
          <p className="text-xs text-slate-400 text-center py-6">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No reviews yet. Be the first to leave one!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="border border-slate-100 bg-slate-50/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-amber-500 font-bold text-sm">
                    {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {new Date(rev.created_at).toLocaleDateString()}
                  </div>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
