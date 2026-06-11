'use client'

import { useState } from 'react'
import { Star, Send, Sparkles, RotateCcw, ExternalLink, Copy, Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { generateReviewRequest } from '@/lib/mock-responses'

export default function ReviewRequestPage() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  async function handleGenerate() {
    if (!name.trim()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setMessage(generateReviewRequest(name))
    setLoading(false)
  }

  function handleReset() {
    setName('')
    setMessage('')
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const recentRequests = [
    { name: 'Michael Torres', time: '10 min ago', stars: 5, reviewed: true },
    { name: 'Emily Chen', time: '42 min ago', stars: 5, reviewed: true },
    { name: 'David Williams', time: '1 hr ago', stars: null, reviewed: false },
    { name: 'Sarah Johnson', time: '2 hr ago', stars: 4, reviewed: true },
    { name: 'James Park', time: '3 hr ago', stars: null, reviewed: false },
  ]

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Review Request Automation</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Generate personalized review request SMS messages to send after each patient visit.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Generator */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                Generate Review Request
              </CardTitle>
              <CardDescription>
                Enter the patient's name to generate a warm, personalized SMS asking for a Google review.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Patient Name
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Michael Torres"
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleGenerate}
                  disabled={!name.trim() || loading}
                  className="flex-1"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'Generating...' : 'Generate Review Request SMS'}
                </Button>
                {message && (
                  <Button variant="outline" onClick={handleReset}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {/* Quick names */}
              {!message && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">Today's patients:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Michael Torres', 'Emily Chen', 'David Williams', 'Sarah Johnson'].map((n) => (
                      <button
                        key={n}
                        onClick={() => setName(n)}
                        className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats card */}
          <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-gray-900 text-lg">4.9</span>
                <span className="text-gray-500 text-sm">Google Rating</span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">47</p>
                  <p className="text-xs text-gray-500">Reviews this month</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">18</p>
                  <p className="text-xs text-gray-500">Requests sent today</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">40%</p>
                  <p className="text-xs text-gray-500">Conversion rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Preview + History */}
        <div className="space-y-4">
          {loading && (
            <Card className="border-blue-200 bg-blue-50 animate-fade-in">
              <CardContent className="p-6 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-blue-500 animate-spin" />
                <p className="text-sm text-blue-700">Crafting personalized review request for {name}...</p>
              </CardContent>
            </Card>
          )}

          {message && (
            <Card className="border-amber-200 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  SMS Preview
                  <Badge variant="success" className="ml-auto text-xs">Ready to Send ✓</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-amber-50 rounded-xl p-4">
                  <div className="text-xs text-amber-600 font-medium mb-2">
                    ABC Chiropractic → {name}
                  </div>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {message}
                  </p>
                  <div className="text-xs text-gray-400 mt-2 text-right">Now · Ready to send</div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopy}
                    className="flex-1"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy Message'}
                  </Button>
                  <Button size="sm" className="flex-1 bg-amber-500 hover:bg-amber-600">
                    <Send className="w-4 h-4" />
                    Send SMS (Demo)
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!loading && !message && (
            <Card className="border-dashed">
              <CardContent className="p-8 text-center text-gray-400">
                <Star className="w-10 h-10 mx-auto mb-3 opacity-20" />
                <p className="text-sm">Enter a patient name and generate their personalized review request SMS.</p>
              </CardContent>
            </Card>
          )}

          {/* Recent requests */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Today's Review Requests</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentRequests.map((req, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0">
                    {req.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{req.name}</p>
                    <p className="text-xs text-gray-400">{req.time}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    {req.reviewed ? (
                      <div>
                        <div className="flex">
                          {Array.from({ length: req.stars ?? 0 }).map((_, s) => (
                            <Star key={s} className="w-3 h-3 text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-xs text-emerald-600 font-medium">Reviewed ✓</p>
                      </div>
                    ) : (
                      <Badge variant="secondary" className="text-xs">Pending</Badge>
                    )}
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-gray-500">3 of 5 patients reviewed today</p>
                <button className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1">
                  View on Google <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
