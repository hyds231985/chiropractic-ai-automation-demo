'use client'

import { useState } from 'react'
import { BarChart3, Sparkles, Printer, Download, RefreshCw, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { generateDailyReport } from '@/lib/mock-responses'

export default function DailyReportPage() {
  const [report, setReport] = useState('')
  const [loading, setLoading] = useState(false)
  const [generated, setGenerated] = useState(false)

  async function handleGenerate() {
    setLoading(true)
    setReport('')
    await new Promise((r) => setTimeout(r, 2200))
    setReport(generateDailyReport(new Date()))
    setLoading(false)
    setGenerated(true)
  }

  function handlePrint() {
    window.print()
  }

  const highlights = [
    { label: 'Daily Revenue', value: '$2,620', change: '+14.9%', up: true },
    { label: 'Patients Seen', value: '22', change: '88% completion', up: true },
    { label: 'Leads Handled by AI', value: '8', change: '100% auto', up: true },
    { label: 'New Reviews', value: '3 ⭐', change: '5.0 avg', up: true },
  ]

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daily Report Generator</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Generate a comprehensive clinic performance report with one click.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {generated && (
            <>
              <Button variant="outline" size="sm" onClick={handlePrint}>
                <Printer className="w-4 h-4" />
                Print
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4" />
                Export PDF
              </Button>
            </>
          )}
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className={generated ? 'bg-blue-600' : ''}
          >
            {loading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                Generating Report...
              </>
            ) : generated ? (
              <>
                <RefreshCw className="w-4 h-4" />
                Regenerate Report
              </>
            ) : (
              <>
                <BarChart3 className="w-4 h-4" />
                Generate Daily Report
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <Card className="border-blue-200 bg-blue-50 animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-600 animate-spin" />
              </div>
              <div>
                <p className="font-semibold text-blue-900">AI Compiling Daily Report...</p>
                <p className="text-sm text-blue-600">Aggregating patient data, revenue, and automation metrics</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Patient Activity', 'Revenue Data', 'AI Performance', 'Review Stats'].map((item) => (
                <div key={item} className="bg-white/60 rounded-lg p-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <span className="text-xs text-blue-700">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* KPI highlights */}
      {generated && !loading && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
          {highlights.map((h) => (
            <Card key={h.label} className="border-blue-100 bg-gradient-to-br from-white to-blue-50/30">
              <CardContent className="p-4">
                <p className="text-xs font-medium text-gray-500 mb-1">{h.label}</p>
                <p className="text-2xl font-bold text-gray-900">{h.value}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-emerald-600 font-medium">
                  <TrendingUp className="w-3 h-3" />
                  {h.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Report content */}
      {generated && !loading && report && (
        <Card className="animate-fade-in">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-500" />
                Performance Report
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="success" className="text-xs">
                  Generated {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </Badge>
              </div>
            </div>
            <CardDescription>
              Comprehensive clinic performance summary — ready to share with stakeholders.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded-xl p-6 font-mono text-xs text-gray-700 whitespace-pre-wrap leading-relaxed overflow-x-auto border border-gray-200">
              {report}
            </div>

            <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>💡 In production:</strong> This report is automatically emailed to the clinic owner every evening at 6 PM, along with a 1-page executive summary. Staff receive a simplified version highlighting their action items for tomorrow.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Placeholder */}
      {!loading && !generated && (
        <Card className="border-dashed">
          <CardContent className="py-16 text-center text-gray-400">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-base font-medium text-gray-500 mb-2">No Report Generated Yet</p>
            <p className="text-sm mb-6">
              Click the button above to generate today's comprehensive performance report.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-lg mx-auto text-left">
              {['Patient Activity', 'Revenue Summary', 'AI Automation ROI', 'Review Stats'].map((section) => (
                <div key={section} className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                  {section}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
