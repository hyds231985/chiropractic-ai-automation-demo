'use client'

import { useState } from 'react'
import { UserPlus, Sparkles, MessageSquare, ClipboardList, AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { generateLeadResponse, type Priority } from '@/lib/mock-responses'

const priorityConfig: Record<Priority, { variant: 'danger' | 'warning' | 'success'; label: string; icon: React.ElementType; desc: string }> = {
  HIGH: {
    variant: 'danger',
    label: 'HIGH PRIORITY',
    icon: AlertTriangle,
    desc: 'Contact patient within 2 hours',
  },
  MEDIUM: {
    variant: 'warning',
    label: 'MEDIUM PRIORITY',
    icon: Info,
    desc: 'Follow up within 24 hours',
  },
  LOW: {
    variant: 'success',
    label: 'LOW PRIORITY',
    icon: CheckCircle,
    desc: 'Schedule at patient\'s convenience',
  },
}

export default function LeadIntakePage() {
  const [form, setForm] = useState({ name: '', phone: '', symptoms: '' })
  const [result, setResult] = useState<ReturnType<typeof generateLeadResponse> | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.phone || !form.symptoms) return
    setLoading(true)
    setResult(null)
    setSubmitted(false)
    await fetch(
  "https://hook.us2.make.com/eeg4y317x3fnimoyp6821xzoeor56dls",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: form.name,
      phone: form.phone,
      symptoms: form.symptoms,
      submittedAt: new Date().toISOString(),
    }),
  }
)

setResult(generateLeadResponse(form.name, form.phone, form.symptoms))
    setLoading(false)
    setSubmitted(true)
  }

  function handleReset() {
    setForm({ name: '', phone: '', symptoms: '' })
    setResult(null)
    setSubmitted(false)
  }

  const PriorityIcon = result ? priorityConfig[result.priority].icon : null

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Lead Intake Demo</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          Submit a patient inquiry and watch the AI generate personalized responses instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <UserPlus className="w-5 h-5 text-blue-500" />
              New Patient Inquiry
            </CardTitle>
            <CardDescription>
              Fill in the patient details as they would come in from your website or intake form.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Patient Name <span className="text-red-500">*</span>
                </label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Johnson"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <Input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. (555) 847-2291"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Symptoms / Reason for Visit <span className="text-red-500">*</span>
                </label>
                <Textarea
                  name="symptoms"
                  value={form.symptoms}
                  onChange={handleChange}
                  placeholder="e.g. Severe neck pain and numbness in left arm after a car accident last week"
                  className="min-h-[100px]"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      AI Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Submit & Generate AI Response
                    </>
                  )}
                </Button>
                {submitted && (
                  <Button type="button" variant="outline" onClick={handleReset}>
                    Reset
                  </Button>
                )}
              </div>
            </form>

            {/* Try these examples */}
            {!submitted && (
              <div className="mt-5 pt-4 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-500 mb-2">Try these examples:</p>
                <div className="space-y-2">
                  {[
                    { name: 'Sarah Johnson', phone: '(555) 847-2291', symptoms: 'Severe neck pain and numbness shooting down my left arm' },
                    { name: 'James Park', phone: '(555) 329-1047', symptoms: 'Lower back pain and stiffness, especially in the morning' },
                    { name: 'Emily Chen', phone: '(555) 710-3382', symptoms: 'Mild shoulder tension from sitting at a desk all day' },
                  ].map((ex) => (
                    <button
                      key={ex.name}
                      onClick={() => setForm(ex)}
                      className="w-full text-left text-xs px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
                    >
                      <span className="font-medium">{ex.name}</span> — {ex.symptoms.substring(0, 50)}...
                    </button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          {loading && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-blue-600 animate-spin" />
                  </div>
                  <div>
                    <p className="font-semibold text-blue-900">AI is analyzing the inquiry...</p>
                    <p className="text-sm text-blue-600">Generating personalized patient message and staff summary</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {['Analyzing symptoms...', 'Determining priority level...', 'Crafting patient message...'].map((step, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                      {step}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {result && (
            <>
              {/* Priority Badge */}
              <Card className={`border-2 ${result.priority === 'HIGH' ? 'border-red-200 bg-red-50' : result.priority === 'MEDIUM' ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50'}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  {PriorityIcon && <PriorityIcon className={`w-8 h-8 ${result.priority === 'HIGH' ? 'text-red-500' : result.priority === 'MEDIUM' ? 'text-amber-500' : 'text-emerald-500'}`} />}
                  <div>
                    <Badge variant={priorityConfig[result.priority].variant} className="text-xs mb-1">
                      {priorityConfig[result.priority].label}
                    </Badge>
                    <p className={`text-sm font-medium ${result.priority === 'HIGH' ? 'text-red-700' : result.priority === 'MEDIUM' ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {priorityConfig[result.priority].desc}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Patient Message */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-blue-500" />
                    AI-Generated Patient Message
                    <Badge variant="info" className="ml-auto">Sent via SMS</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed font-mono text-xs">
                    {result.patientMessage}
                  </div>
                </CardContent>
              </Card>

              {/* Staff Summary */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-blue-500" />
                    Staff Alert Summary
                    <Badge variant="secondary" className="ml-auto">Internal</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 rounded-lg p-4 text-xs text-gray-700 whitespace-pre-wrap leading-relaxed font-mono">
                    {result.staffSummary}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!loading && !result && (
            <Card className="border-dashed">
              <CardContent className="p-8 text-center text-gray-400">
                <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Fill out the form and submit to see the AI-generated response appear here.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
