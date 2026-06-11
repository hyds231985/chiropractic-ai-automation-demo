'use client'

import { useState } from 'react'
import { PhoneMissed, Phone, MessageSquare, Send, Bot, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { AUTO_SMS_RESPONSE, generateMissedCallFollowUp } from '@/lib/mock-responses'

type Step = 'idle' | 'ringing' | 'missed' | 'sms_sent' | 'awaiting_reply' | 'ai_replied'

export default function MissedCallPage() {
  const [phone, setPhone] = useState('')
  const [step, setStep] = useState<Step>('idle')
  const [patientReply, setPatientReply] = useState('')
  const [aiFollowUp, setAiFollowUp] = useState('')
  const [loadingFollowUp, setLoadingFollowUp] = useState(false)

  async function simulateMissedCall() {
    if (!phone) return
    setStep('ringing')
    await new Promise((r) => setTimeout(r, 1500))
    setStep('missed')
    await new Promise((r) => setTimeout(r, 1000))
    setStep('sms_sent')
    setTimeout(() => setStep('awaiting_reply'), 800)
  }

  async function sendPatientReply() {
    if (!patientReply.trim()) return
    setLoadingFollowUp(true)
    await new Promise((r) => setTimeout(r, 1400))
    setAiFollowUp(generateMissedCallFollowUp(patientReply))
    setLoadingFollowUp(false)
    setStep('ai_replied')
  }

  function reset() {
    setPhone('')
    setStep('idle')
    setPatientReply('')
    setAiFollowUp('')
  }

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Missed Call Automation</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            See how the system automatically follows up on every missed call with a personalized SMS.
          </p>
        </div>
        {step !== 'idle' && (
          <Button variant="outline" size="sm" onClick={reset}>
            <RotateCcw className="w-4 h-4" />
            Reset Demo
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Controls */}
        <div className="space-y-4">
          {/* Phone input */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Phone className="w-5 h-5 text-amber-500" />
                Simulate Incoming Call
              </CardTitle>
              <CardDescription>
                Enter a phone number and simulate a missed call to trigger the automation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Patient Phone Number
                </label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. (555) 847-2291"
                  disabled={step !== 'idle'}
                />
              </div>
              <Button
                onClick={simulateMissedCall}
                disabled={!phone || step !== 'idle'}
                variant="default"
                className="w-full bg-amber-500 hover:bg-amber-600"
              >
                <PhoneMissed className="w-4 h-4" />
                {step === 'ringing' ? 'Phone is ringing...' : 'Simulate Missed Call'}
              </Button>

              {/* Try these */}
              {step === 'idle' && (
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-2">Quick fill:</p>
                  <div className="flex flex-wrap gap-2">
                    {['(555) 847-2291', '(555) 329-1047', '(555) 621-4490'].map((p) => (
                      <button
                        key={p}
                        onClick={() => setPhone(p)}
                        className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Status Timeline */}
          {step !== 'idle' && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Automation Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      id: 'ringing',
                      label: 'Incoming call detected',
                      sublabel: `From ${phone}`,
                      done: ['missed', 'sms_sent', 'awaiting_reply', 'ai_replied'].includes(step),
                      active: step === 'ringing',
                    },
                    {
                      id: 'missed',
                      label: 'Call missed — no answer',
                      sublabel: 'Automation triggered',
                      done: ['sms_sent', 'awaiting_reply', 'ai_replied'].includes(step),
                      active: step === 'missed',
                    },
                    {
                      id: 'sms',
                      label: 'Auto-SMS sent',
                      sublabel: '< 30 seconds after missed call',
                      done: ['awaiting_reply', 'ai_replied'].includes(step),
                      active: step === 'sms_sent',
                    },
                    {
                      id: 'reply',
                      label: 'Awaiting patient reply',
                      sublabel: 'AI ready to respond',
                      done: step === 'ai_replied',
                      active: step === 'awaiting_reply',
                    },
                  ].map((s, i) => (
                    <div key={s.id} className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold transition-all duration-500 ${
                          s.done
                            ? 'bg-emerald-500 text-white'
                            : s.active
                            ? 'bg-blue-500 text-white animate-pulse'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {s.done ? '✓' : i + 1}
                      </div>
                      <div>
                        <p
                          className={`text-sm font-medium ${
                            s.done ? 'text-gray-900' : s.active ? 'text-blue-600' : 'text-gray-400'
                          }`}
                        >
                          {s.label}
                        </p>
                        <p className="text-xs text-gray-400">{s.sublabel}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Messages */}
        <div className="space-y-4">
          {/* Auto SMS */}
          {['sms_sent', 'awaiting_reply', 'ai_replied'].includes(step) && (
            <Card className="border-blue-200 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-500" />
                  Auto-SMS Sent Immediately
                  <Badge variant="info" className="ml-auto text-xs">Delivered ✓</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 rounded-xl p-4 relative">
                  <div className="text-xs text-blue-500 font-medium mb-2">
                    ABC Chiropractic → {phone}
                  </div>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {AUTO_SMS_RESPONSE}
                  </p>
                  <div className="text-xs text-gray-400 mt-2 text-right">Just now · Delivered</div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Patient Reply Input */}
          {step === 'awaiting_reply' && (
            <Card className="border-gray-200 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  Simulate Patient Reply
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  value={patientReply}
                  onChange={(e) => setPatientReply(e.target.value)}
                  placeholder="Patient types their reply here..."
                  onKeyDown={(e) => e.key === 'Enter' && sendPatientReply()}
                />
                <div className="flex flex-wrap gap-2">
                  {[
                    'I want to book an appointment',
                    'I have bad back pain',
                    'Do you take insurance?',
                    'What are your hours?',
                  ].map((s) => (
                    <button
                      key={s}
                      onClick={() => setPatientReply(s)}
                      className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <Button
                  onClick={sendPatientReply}
                  disabled={!patientReply.trim() || loadingFollowUp}
                  className="w-full"
                >
                  <Send className="w-4 h-4" />
                  {loadingFollowUp ? 'AI Generating Response...' : 'Send Reply & Get AI Follow-up'}
                </Button>
              </CardContent>
            </Card>
          )}

          {loadingFollowUp && (
            <Card className="border-blue-100 bg-blue-50 animate-fade-in">
              <CardContent className="p-4 flex items-center gap-3">
                <Bot className="w-5 h-5 text-blue-500 animate-pulse" />
                <p className="text-sm text-blue-700">AI analyzing patient reply and generating response...</p>
              </CardContent>
            </Card>
          )}

          {/* AI Follow-up */}
          {step === 'ai_replied' && aiFollowUp && (
            <Card className="border-emerald-200 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Bot className="w-4 h-4 text-emerald-500" />
                  AI Follow-up Response
                  <Badge variant="success" className="ml-auto text-xs">Auto-sent ✓</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="text-xs text-emerald-600 font-medium mb-2">
                    ABC Chiropractic → {phone}
                  </div>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {aiFollowUp}
                  </p>
                  <div className="text-xs text-gray-400 mt-2 text-right">Just now · Delivered</div>
                </div>
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">
                    💡 <strong>In the real system:</strong> This response is sent automatically within seconds of the patient's reply — 24/7, no staff required.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 'idle' && (
            <Card className="border-dashed">
              <CardContent className="p-8 text-center text-gray-400">
                <PhoneMissed className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Enter a phone number and click "Simulate Missed Call" to see the automation in action.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
