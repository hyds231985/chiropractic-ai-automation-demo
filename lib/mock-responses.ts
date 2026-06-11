export type Priority = 'HIGH' | 'MEDIUM' | 'LOW'

export interface LeadResponse {
  patientMessage: string
  staffSummary: string
  priority: Priority
}

export function generateLeadResponse(
  name: string,
  phone: string,
  symptoms: string
): LeadResponse {
  const isHighPriority =
    /severe|intense|unbearable|shooting|numbness|tingling|radiation|can't move|emergency/i.test(
      symptoms
    )
  const isMediumPriority =
    /pain|ache|stiff|sore|hurt|discomfort|pressure|tension/i.test(symptoms)
  const priority: Priority = isHighPriority
    ? 'HIGH'
    : isMediumPriority
    ? 'MEDIUM'
    : 'LOW'

  const urgencyText =
    priority === 'HIGH'
      ? 'As soon as possible — we want to see you today or tomorrow.'
      : priority === 'MEDIUM'
      ? 'We recommend scheduling within the next 2–3 days.'
      : 'At your earliest convenience — we have flexible scheduling.'

  const patientMessage = `Hi ${name}! 👋

Thank you for reaching out to ABC Chiropractic. We received your message and truly care about getting you the relief you deserve.

Based on what you've shared — "${symptoms}" — our team is confident we can help. Dr. Smith has helped hundreds of patients with similar concerns and we'd love to do the same for you.

🗓️ ${urgencyText}

To book your appointment:
• Reply YES to this message
• Call us: (555) 123-4567
• Book online: abcchiro.com/book

Your first visit includes a comprehensive assessment and personalized treatment plan.

Looking forward to helping you feel better!
— ABC Chiropractic Team 💙`

  const actionLine =
    priority === 'HIGH'
      ? '⚡ URGENT: Contact patient within 2 hours. Potential acute condition.'
      : priority === 'MEDIUM'
      ? '📋 ACTION: Follow up within 24 hours to schedule initial assessment.'
      : '📋 ACTION: Schedule routine new patient consultation at their convenience.'

  const staffSummary = `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NEW PATIENT INQUIRY — STAFF ALERT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name:           ${name}
Phone:          ${phone}
Chief Complaint: ${symptoms}
Priority:       ${priority}
Received:       ${new Date().toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })}

AI AUTO-RESPONSE: ✅ Sent to patient

${actionLine}

SUGGESTED APPOINTMENT TYPE:
${
  priority === 'HIGH'
    ? '→ Acute care / same-day evaluation'
    : '→ New patient comprehensive assessment (60 min)'
}

NOTES FOR DR. SMITH:
Patient reports: "${symptoms}"
${
  priority === 'HIGH'
    ? 'Red flag indicators present. Prioritize evaluation.'
    : 'Routine intake. Standard new patient protocol applies.'
}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`

  return { patientMessage, staffSummary, priority }
}

export const AUTO_SMS_RESPONSE = `Hi there! 👋

You recently called ABC Chiropractic and we're sorry we missed you!

We'd love to help you feel better. Here's how to reach us:
• Reply to this text — we respond within minutes
• Call us: (555) 123-4567
• Book online: abcchiro.com/book

📅 Hours: Mon–Fri 8AM–6PM | Sat 9AM–2PM

— ABC Chiropractic Team 💙`

export function generateMissedCallFollowUp(patientReply: string): string {
  const lower = patientReply.toLowerCase()

  if (/appointment|book|schedule|come in|visit/i.test(lower)) {
    return `Perfect! Let's get you scheduled. 📅

We have openings this week:
• Tuesday at 10:00 AM or 2:00 PM
• Wednesday at 9:00 AM or 4:00 PM
• Thursday at 11:00 AM or 3:00 PM

Which works best for you? Or call us at (555) 123-4567 for instant booking!`
  }

  if (/pain|hurt|ache|sore|stiff|injury|neck|back|shoulder/i.test(lower)) {
    return `I'm so sorry to hear you're in pain — let's get you in quickly! 💙

Our chiropractors specialize in exactly that and we often have same-day availability for patients in pain.

Would morning or afternoon work better for you? I can check our earliest opening right away.`
  }

  if (/price|cost|how much|insurance|coverage/i.test(lower)) {
    return `Great question! Here's our pricing overview:

💰 New Patient Consultation: $75
💰 Standard Adjustment: $55–$85
💰 Extended Treatment: $95–$120

✅ Insurance Accepted: Blue Cross, Aetna, Cigna, United, Medicare + more

We also offer flexible payment plans. Would you like to schedule a free benefits check?`
  }

  if (/hours|open|close|when/i.test(lower)) {
    return `Here are our hours:

📅 Monday – Friday: 8:00 AM – 6:00 PM
📅 Saturday: 9:00 AM – 2:00 PM
📅 Sunday: Closed

Would you like to book an appointment? We have openings as early as tomorrow morning! 😊`
  }

  return `Thanks for reaching out! Our team is ready to help. 😊

Would you like to:
• Schedule an appointment
• Ask about our services
• Get pricing information

Just let us know and we'll take care of you right away! — ABC Chiropractic`
}

export function generateReviewRequest(patientName: string): string {
  return `Hi ${patientName}! 😊

Thank you for choosing ABC Chiropractic for your care today. It was a pleasure having you in!

We hope you're already feeling the difference. If you have 60 seconds, we'd truly appreciate it if you could share your experience — your feedback helps our community find the care they need.

⭐ Leave us a Google Review:
https://g.page/abc-chiropractic/review

Every review means the world to our team. Thank you in advance!

With care,
Dr. Smith & The ABC Chiropractic Team
📞 (555) 123-4567
🌐 abcchiro.com`
}

export function generateDailyReport(date: Date): string {
  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return `═══════════════════════════════════════════════════
          ABC CHIROPRACTIC CLINIC
          DAILY PERFORMANCE REPORT
          ${dateStr}
═══════════════════════════════════════════════════

PATIENT ACTIVITY
───────────────────────────────────────────────────
✅  Appointments Completed:       22 of 25 scheduled
❌  No-Shows:                     2
⚠️   Cancellations (rescheduled):  1
🆕  New Patients Seen:            6
↩️   Returning Patients:           16
📊  Completion Rate:              88%

LEAD GENERATION & AI PERFORMANCE
───────────────────────────────────────────────────
📥  New Inquiries Received:       8
🤖  AI Auto-Responses Sent:       8   (100% response rate)
⏱️   Avg. AI Response Time:        < 2 minutes
📅  Appointments Booked from Leads: 5  (62.5% conversion)
🔥  Hot Leads Flagged as Priority: 2

MISSED CALL AUTOMATION
───────────────────────────────────────────────────
📞  Missed Calls Today:           4
💬  Auto-SMS Sent:                4   (100% coverage)
✅  Patient Replies Received:     3   (75% engagement)
📅  Appointments Booked:          2   (from missed calls)
💡  Est. Revenue Recovered:       $170

REVIEW MANAGEMENT
───────────────────────────────────────────────────
📤  Review Requests Sent:         18
⭐  New Google Reviews Today:     3   (avg rating: 5.0 ⭐)
📊  Overall Google Rating:        4.9 / 5.0 ⭐⭐⭐⭐⭐
📈  Reviews This Month:           47 total
🏆  vs. Last Month:               +12 reviews (+34%)

REVENUE SUMMARY
───────────────────────────────────────────────────
💰  Standard Adjustments:     16 × $85    =   $1,360
💰  New Patient Consults:      6 × $150   =     $900
💰  Extended Treatments:       3 × $120   =     $360
   ──────────────────────────────────────────────
💵  DAILY REVENUE TOTAL:                    $2,620
📈  vs. Yesterday:            +$340        (+14.9%)
📈  vs. Last Week Same Day:   +$520        (+24.8%)
📅  Monthly Revenue To Date:  $47,840      (on track)

AUTOMATION ROI SUMMARY
───────────────────────────────────────────────────
🤖  Leads auto-handled:           8   (est. $600 value)
📞  Missed calls recovered:       2   (est. $170 value)
⭐  Reviews generated:            3   (reputation value)
🕒  Staff hours saved:            ~2.5 hours
💰  Estimated Automation Value:   $900+ / day
📆  Projected Monthly AI ROI:     $27,000+

NOTES & RECOMMENDATIONS
───────────────────────────────────────────────────
📌  High demand on ${dateStr.split(',')[0]} afternoons — consider
    adding a 4:30 PM slot (+2–3 patients/week est.)

📌  3 patients cited Google reviews as how they found
    us — review automation ROI is confirmed strong.

📌  8 patients haven't visited in 60+ days — recommend
    sending a re-engagement SMS campaign this week.

📌  Lead from 2:14 PM (neck + numbness) flagged HIGH
    priority — confirm Dr. Smith follow-up occurred.

───────────────────────────────────────────────────
Generated by ABC Chiropractic AI System
Report Time: ${timeStr}
Powered by AI Automation Suite v2.4
═══════════════════════════════════════════════════`
}

// ── AI Receptionist ──────────────────────────────

export type ChatPhase =
  | 'initial'
  | 'patient_type'
  | 'day_selection'
  | 'time_selection'
  | 'contact_info'
  | 'confirmed'
  | 'general'

export interface ChatState {
  phase: ChatPhase
  patientType?: string
  selectedDay?: string
  selectedTime?: string
}

export interface ChatResponse {
  text: string
  nextState: ChatState
  suggestions: string[]
}

export function getAIResponse(message: string, state: ChatState): ChatResponse {
  const lower = message.toLowerCase()

  const SYMPTOM_RE =
    /pain|ache|hurt|sore|stiff|injury|headache|migraine|neck|back|shoulder|hip|knee|dizzy|numb|tingling|spasm/i
  const DAY_RE =
    /monday|tuesday|wednesday|thursday|friday|saturday|today|tomorrow|next week/i
  const TIME_RE = /9|10|11|1|2|3|4|morning|afternoon/i

  switch (state.phase) {
    case 'initial': {
      if (SYMPTOM_RE.test(lower)) {
        return {
          text: "I'm sorry to hear that — you've come to the right place! Our chiropractors specialize in exactly that.\n\nAre you a **new patient** or an **existing patient** with us?",
          nextState: { ...state, phase: 'patient_type' },
          suggestions: ['New patient', 'Existing patient'],
        }
      }
      if (/schedule|appointment|book|see a doctor|come in/i.test(lower)) {
        return {
          text: "I'd be happy to help you schedule an appointment! First, are you a **new patient** or an **existing patient** with ABC Chiropractic?",
          nextState: { ...state, phase: 'patient_type' },
          suggestions: ['New patient', 'Existing patient'],
        }
      }
      if (/hours|open|close|when/i.test(lower)) {
        return {
          text: 'Our office hours are:\n\n📅 **Monday – Friday:** 8:00 AM – 6:00 PM\n📅 **Saturday:** 9:00 AM – 2:00 PM\n📅 **Sunday:** Closed\n\nWould you like to schedule an appointment?',
          nextState: { ...state, phase: 'general' },
          suggestions: ['Yes, schedule an appointment', 'Ask another question'],
        }
      }
      if (/price|cost|how much|insurance/i.test(lower)) {
        return {
          text: 'Great question! Here\'s a quick overview:\n\n💰 **New Patient Consult:** $75\n💰 **Standard Adjustment:** $55–$85\n\n✅ We accept most insurance: Aetna, Blue Cross, Cigna, United, Medicare\n\nWould you like to schedule a visit?',
          nextState: { ...state, phase: 'general' },
          suggestions: ['Schedule appointment', 'Ask another question'],
        }
      }
      return {
        text: 'I\'m here to help! How can I assist you today? You can:\n\n• Schedule an appointment\n• Ask about our services\n• Get pricing information\n• Check our office hours',
        nextState: state,
        suggestions: ['Schedule appointment', 'I have back pain', 'What are your hours?'],
      }
    }

    case 'patient_type': {
      if (/new/i.test(lower)) {
        return {
          text: "Welcome! 🎉 We're so excited to welcome you as a new patient at ABC Chiropractic!\n\nWhat **day** would you like to come in? We have great availability this week.",
          nextState: { ...state, phase: 'day_selection', patientType: 'new' },
          suggestions: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        }
      }
      if (/existing|returning|been|before|already|yes/i.test(lower)) {
        return {
          text: "Welcome back! It's wonderful to hear from you again. 😊\n\nWhat **day** works best for your next appointment?",
          nextState: { ...state, phase: 'day_selection', patientType: 'existing' },
          suggestions: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        }
      }
      return {
        text: 'Are you visiting ABC Chiropractic for the **first time**, or have you been a patient with us before?',
        nextState: state,
        suggestions: ['New patient', 'Existing patient'],
      }
    }

    case 'day_selection': {
      const match = lower.match(
        /monday|tuesday|wednesday|thursday|friday|saturday|today|tomorrow/
      )
      const day = match
        ? match[0].charAt(0).toUpperCase() + match[0].slice(1)
        : 'that day'

      return {
        text: `${day} works great! 📅 Here are our available time slots:\n\n⏰ **9:00 AM**\n⏰ **11:00 AM**\n⏰ **2:00 PM**\n⏰ **4:00 PM**\n\nWhich time works best for you?`,
        nextState: { ...state, phase: 'time_selection', selectedDay: day },
        suggestions: ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      }
    }

    case 'time_selection': {
      let time = 'that time'
      if (/9|nine/i.test(lower)) time = '9:00 AM'
      else if (/11|eleven/i.test(lower)) time = '11:00 AM'
      else if (/2|two|afternoon/i.test(lower)) time = '2:00 PM'
      else if (/4|four/i.test(lower)) time = '4:00 PM'
      else if (/morning/i.test(lower)) time = '9:00 AM'

      return {
        text: `${time} is available! 🎉\n\nTo complete your booking, could you share:\n• Your **full name**\n• Your **phone number**\n\n(This is just a demo — no real data is collected.)`,
        nextState: { ...state, phase: 'contact_info', selectedTime: time },
        suggestions: [],
      }
    }

    case 'contact_info': {
      return {
        text: `Thank you so much! ✅\n\n**Your appointment is confirmed!**\n\n📅 **Day:** ${state.selectedDay}\n⏰ **Time:** ${state.selectedTime}\n🏥 **Location:** ABC Chiropractic\n📍 123 Wellness Ave, Suite 100\n\nYou'll receive a confirmation text shortly. Please arrive **10 minutes early** to complete your new patient paperwork.\n\nWe look forward to seeing you! 💙`,
        nextState: { ...state, phase: 'confirmed' },
        suggestions: ["That's all, thank you!", 'What should I bring?', 'Get directions'],
      }
    }

    case 'confirmed':
    case 'general': {
      if (/bring|prepare|what to/i.test(lower)) {
        return {
          text: 'For your appointment, please bring:\n\n📋 **Photo ID**\n📋 **Insurance card** (if applicable)\n📋 **List of current medications**\n📋 **Any recent X-rays or MRI results**\n\nWe\'ll take care of the rest! See you soon. 😊',
          nextState: state,
          suggestions: ['Get directions', "That's all, thank you!"],
        }
      }
      if (/direct|address|where|location|map/i.test(lower)) {
        return {
          text: 'We are located at:\n\n📍 **123 Wellness Ave, Suite 100**\nHealthcare Plaza, Downtown\n\n🅿️ Free parking available in the front lot.\n🚌 Bus routes 12 and 45 stop nearby.\n\nSee you soon! 😊',
          nextState: state,
          suggestions: ["That's all, thank you!", 'Schedule another appointment'],
        }
      }
      if (/thank|thanks|great|perfect|wonderful|awesome/i.test(lower)) {
        return {
          text: "You're so welcome! 💙 We truly look forward to helping you feel your best.\n\nIf you ever have questions before your appointment, don't hesitate to reach out. See you soon!\n\n— ABC Chiropractic Team",
          nextState: state,
          suggestions: ['Ask another question'],
        }
      }
      return {
        text: "I'm happy to help with anything else! Feel free to ask about our services, pricing, directions, or anything else on your mind. 😊",
        nextState: state,
        suggestions: ['Schedule appointment', 'Ask about services', 'Get directions'],
      }
    }

    default:
      return {
        text: 'Thank you for contacting ABC Chiropractic! How can I help you today?',
        nextState: { phase: 'initial' },
        suggestions: ['Schedule appointment', 'I have back pain', 'What are your hours?'],
      }
  }
}
