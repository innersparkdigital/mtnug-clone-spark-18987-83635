import { escapeDeep, isEmail } from "../_shared/authz.ts";
import { recentlySubmitted, signedInTeamMember } from "../_shared/recipient-binding.ts";

// Who may send what:
//  - internal notices always go to our own inbox, whatever the request says;
//  - finance and backup emails need a signed-in team member;
//  - confirmations go only to an address that has just been submitted through a site form.
const INTERNAL_NOTICE_TYPES = new Set([
  'contact-inquiry', 'career-application-notify', 'app-waitlist-notify', 'business-inquiry-notify',
  'professional-application-notify', 'newsletter-notify', 'account-deletion-notify',
])
const TEAM_ONLY_TYPES = new Set(['invoice', 'payment-receipt', 'invoice-reminder', 'backup'])
const INTERNAL_INBOXES = new Set(['info@innersparkafrica.com', 'support@innersparkafrica.com'])
const cleanSubject = (v: string) => String(v || '').replace(/[\r\n]+/g, ' ').slice(0, 200)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'
const FROM_EMAIL = 'InnerSpark Africa <info@innersparkafrica.com>'
const FINANCE_FROM_EMAIL = 'InnerSpark Finance <finance@innersparkafrica.com>'

// Map email types that should be sent from finance@
const FINANCE_TYPES = new Set(['invoice', 'payment-receipt', 'invoice-reminder'])

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')
  if (!LOVABLE_API_KEY) {
    return new Response(JSON.stringify({ error: 'LOVABLE_API_KEY not configured' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
  if (!RESEND_API_KEY) {
    return new Response(JSON.stringify({ error: 'RESEND_API_KEY not configured' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  try {
    const { type, to: requestedTo, data: rawData } = await req.json()
    let to: string = typeof requestedTo === 'string' ? requestedTo.trim() : ''

    const teamMember = await signedInTeamMember(req)
    if (typeof type === 'string' && INTERNAL_NOTICE_TYPES.has(type)) {
      // Internal notices never leave our own inboxes.
      to = INTERNAL_INBOXES.has(to.toLowerCase()) ? to.toLowerCase() : 'info@innersparkafrica.com'
    } else if (typeof type === 'string' && TEAM_ONLY_TYPES.has(type)) {
      if (!teamMember) {
        return new Response(JSON.stringify({ error: 'Sign-in required' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }
    } else if (!teamMember) {
      if (!isEmail(to) || !(await recentlySubmitted(to))) {
        // Nothing to confirm for this address: answer quietly without sending anything.
        return new Response(JSON.stringify({ success: true, skipped: true }), {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }
    }
    // Text typed into forms is always shown as plain text. Team-only emails are built
    // from records our own staff manage and already escape their fields.
    const data = TEAM_ONLY_TYPES.has(type) && type !== 'backup'
      ? (rawData || {})
      : escapeDeep(rawData && typeof rawData === 'object' ? rawData : {})

    if (!type || !isEmail(to)) {
      return new Response(JSON.stringify({ error: 'type and to are required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const email = buildEmail(type, data)
    if (!email) {
      return new Response(JSON.stringify({ error: `Unknown email type: ${type}` }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const response = await fetch(`${GATEWAY_URL}/emails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'X-Connection-Api-Key': RESEND_API_KEY,
      },
      body: JSON.stringify({
        from: FINANCE_TYPES.has(type) ? FINANCE_FROM_EMAIL : FROM_EMAIL,
        to: [to],
        subject: cleanSubject(email.subject),
        html: email.html,
        ...(email.replyTo && isEmail(email.replyTo) ? { reply_to: email.replyTo } : {}),
      }),
    })

    const result = await response.json()
    if (!response.ok) {
      console.error('Resend API error:', response.status, String(result?.name || ''))
      return new Response(JSON.stringify({ error: `Email send failed [${response.status}]` }), {
        status: response.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    console.log('Email sent via Resend:', { type })
    return new Response(JSON.stringify({ success: true, id: result.id }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error: unknown) {
    console.error('Error in send-resend-email:', error)
    const msg = error instanceof Error ? error.message : 'Unknown error'
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})

interface EmailContent {
  subject: string
  html: string
  replyTo?: string
}

function buildEmail(type: string, data: Record<string, any>): EmailContent | null {
  switch (type) {
    case 'contact-confirmation':
      return contactConfirmation(data)
    case 'training-confirmation':
      return trainingConfirmation(data)
    case 'newsletter-welcome':
      return newsletterWelcome(data)
    case 'career-application':
      return careerApplication(data)
    case 'app-waitlist':
      return appWaitlist(data)
    case 'callback-confirmation':
      return callbackConfirmation(data)
    case 'business-inquiry':
      return businessInquiry(data)
    case 'professional-application':
      return professionalApplication(data)
    case 'booking-confirmation':
      return bookingConfirmation(data)
    case 'backup':
      return backupEmail(data)
    case 'contact-inquiry':
      return contactInquiry(data)
    case 'career-application-notify':
      return careerApplicationNotify(data)
    case 'app-waitlist-notify':
      return appWaitlistNotify(data)
    case 'business-inquiry-notify':
      return businessInquiryNotify(data)
    case 'professional-application-notify':
      return professionalApplicationNotify(data)
    case 'newsletter-notify':
      return newsletterNotify(data)
    case 'account-deletion-confirmation':
      return accountDeletionConfirmation(data)
    case 'account-deletion-notify':
      return accountDeletionNotify(data)
    case 'invoice':
      return invoiceEmail(data)
    case 'payment-receipt':
      return paymentReceiptEmail(data)
    default:
      return null
  }
}

const BRAND_COLOR = '#5B6ABF'
const SITE = 'InnerSpark Africa'
const LOGO_URL = 'https://hnjpsvpudwwyzrrwzbpa.supabase.co/storage/v1/object/public/email-assets/logo.png'
const FOOTER_BANNER_URL = 'https://hnjpsvpudwwyzrrwzbpa.supabase.co/storage/v1/object/public/email-assets/footer-banner.png'

function googleCalendarUrl(title: string, date: string, time: string, location?: string): string {
  try {
    const cleanDate = date.replace(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),?\s*/i, '')
    const startMatch = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i)
    const endMatch = time.match(/[–\-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i)

    if (!startMatch) return ''

    let startHour = parseInt(startMatch[1])
    const startMin = startMatch[2]
    if (startMatch[3].toUpperCase() === 'PM' && startHour !== 12) startHour += 12
    if (startMatch[3].toUpperCase() === 'AM' && startHour === 12) startHour = 0

    let endHour = startHour + 1
    let endMin = startMin
    if (endMatch) {
      endHour = parseInt(endMatch[1])
      endMin = endMatch[2]
      if (endMatch[3].toUpperCase() === 'PM' && endHour !== 12) endHour += 12
      if (endMatch[3].toUpperCase() === 'AM' && endHour === 12) endHour = 0
    }

    const dateObj = new Date(cleanDate)
    if (isNaN(dateObj.getTime())) return ''

    const y = dateObj.getFullYear()
    const m = String(dateObj.getMonth() + 1).padStart(2, '0')
    const d = String(dateObj.getDate()).padStart(2, '0')

    const startDt = `${y}${m}${d}T${String(startHour).padStart(2, '0')}${startMin}00`
    const endDt = `${y}${m}${d}T${String(endHour).padStart(2, '0')}${endMin}00`

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${startDt}/${endDt}`,
      details: `Join us for this InnerSpark Africa wellness session.${location ? `\n\nMeeting link: ${location}` : ''}`,
      ctz: 'Africa/Nairobi',
    })
    if (location) params.set('location', location)

    return `https://calendar.google.com/calendar/render?${params.toString()}`
  } catch {
    return ''
  }
}

function wrap(title: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;">
    <div style="background:${BRAND_COLOR};padding:28px 25px;text-align:center;">
      <div style="display:inline-block;background:#ffffff;border-radius:12px;padding:10px 24px;">
        <img src="${LOGO_URL}" alt="${SITE}" style="max-width:200px;height:auto;display:block;" />
      </div>
    </div>
    <div style="padding:30px 25px 20px;">
      <h2 style="font-size:22px;font-weight:bold;color:#1a1a1a;margin:0 0 16px;">${title}</h2>
      ${body}
      <hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0;">
      <p style="font-size:13px;color:#999;margin:0 0 20px;line-height:1.5;">
        Warm regards,<br>The ${SITE} Team<br>
        <a href="https://www.innersparkafrica.com" style="color:${BRAND_COLOR};">www.innersparkafrica.com</a>
      </p>
    </div>
    <div style="margin:0;">
      <a href="https://www.innersparkafrica.com" target="_blank">
        <img src="${FOOTER_BANNER_URL}" alt="Get the InnerSpark Mobile App" style="width:100%;max-width:600px;height:auto;display:block;" />
      </a>
    </div>
  </div>
</body></html>`
}

const p = (text: string) => `<p style="font-size:15px;color:#555;line-height:1.6;margin:0 0 20px;">${text}</p>`
const detail = (label: string, value: string) => `<p style="font-size:12px;color:#888;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.5px;">${label}</p><p style="font-size:14px;color:#333;margin:0 0 12px;line-height:1.5;">${value}</p>`
const box = (content: string) => `<div style="background:#f4f5fb;border-radius:8px;padding:16px 20px;margin:0 0 24px;">${content}</div>`
const btn = (text: string, url: string) => `<div style="text-align:center;margin:24px 0;"><a href="${url}" style="display:inline-block;background:${BRAND_COLOR};color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:600;font-size:15px;">${text}</a></div>`
const btnOutline = (text: string, url: string) => `<div style="text-align:center;margin:12px 0;"><a href="${url}" style="display:inline-block;border:2px solid ${BRAND_COLOR};color:${BRAND_COLOR};padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;">${text}</a></div>`

function contactConfirmation(d: Record<string, any>): EmailContent {
  const name = d.name || 'there'
  return {
    subject: 'We received your message — InnerSpark Africa',
    html: wrap(
      `Thank you, ${name}!`,
      p('We have received your message and our team will get back to you within 24–48 hours.') +
      (d.subject ? box(detail('Subject', d.subject) + (d.message ? detail('Your message', d.message) : '')) : '') +
      p('If your matter is urgent, you can also reach us directly on WhatsApp at <strong>+256 792 085 773</strong>.')
    ),
  }
}

function trainingConfirmation(d: Record<string, any>): EmailContent {
  const calUrl = googleCalendarUrl(
    d.trainingTitle || 'InnerSpark Wellness Training',
    d.trainingDate || '',
    d.trainingTime || '',
    d.meetingLink || ''
  )
  return {
    subject: `Registration Confirmed: ${d.trainingTitle || 'Wellness Training'}`,
    html: wrap(
      `You're registered, ${d.recipientName || 'there'}!`,
      p(`Thank you for registering for <strong>${d.trainingTitle}</strong>. We look forward to having you join us.`) +
      box(
        detail('📅 Date', d.trainingDate || 'TBC') +
        detail('⏰ Time', d.trainingTime || 'TBC') +
        detail(`👩‍⚕️ ${d.facilitatorRole || 'Facilitator'}`, `${d.facilitatorName || ''} — ${d.facilitatorTitle || ''}`)
      ) +
      (d.meetingLink ? btn('Join Google Meet', d.meetingLink) : '') +
      (calUrl ? btnOutline('📅 Add to Google Calendar', calUrl) : '') +
      p('If you have any questions, feel free to reply to this email or reach us on WhatsApp at <strong>+256 792 085 773</strong>.')
    ),
  }
}

function newsletterWelcome(d: Record<string, any>): EmailContent {
  return {
    subject: 'Welcome to InnerSpark Africa Newsletter!',
    html: wrap(
      'Welcome to our wellness community!',
      p('Thank you for subscribing to the InnerSpark Africa newsletter.') +
      p('You\'ll receive expert tips, resources, and the latest articles on mental wellness delivered to your inbox.') +
      btn('Visit Our Website', 'https://www.innersparkafrica.com') +
      p('We respect your privacy. You can unsubscribe anytime.')
    ),
  }
}

function careerApplication(d: Record<string, any>): EmailContent {
  return {
    subject: 'Application Received — InnerSpark Africa',
    html: wrap(
      `Thank you for applying, ${d.name || 'there'}!`,
      p(`We've received your application for the <strong>${d.position || 'open'}</strong> position.`) +
      box(detail('Position', d.position || 'N/A') + detail('Experience', `${d.experience_years || 'N/A'} years`)) +
      p('Our team will review your application and get back to you within 5–7 business days.') +
      p('If you have any questions in the meantime, feel free to reach out.')
    ),
  }
}

function appWaitlist(d: Record<string, any>): EmailContent {
  return {
    subject: "You're on the list! — InnerSpark Africa App",
    html: wrap(
      "You're on the waitlist!",
      p(`Thank you${d.name ? `, ${d.name}` : ''}! We've added you to our app launch notification list.`) +
      p("We're working hard to bring you a seamless mental wellness experience on your phone. You'll be among the first to know when we launch!") +
      btn('Learn More', 'https://www.innersparkafrica.com')
    ),
  }
}

function callbackConfirmation(d: Record<string, any>): EmailContent {
  return {
    subject: 'Callback Request Received — InnerSpark Africa',
    html: wrap(
      `We'll call you back, ${d.name || 'there'}!`,
      p('Thank you for requesting a callback. One of our wellness team members will reach out to you shortly.') +
      box(detail('Your wellbeing score', `${d.percentage || 'N/A'}%`)) +
      p('If you need immediate support, please call us directly at <strong>+256 792 085 773</strong>.')
    ),
  }
}

function businessInquiry(d: Record<string, any>): EmailContent {
  return {
    subject: 'Business Inquiry Received — InnerSpark Africa',
    html: wrap(
      `Thank you, ${d.name || 'there'}!`,
      p(`We've received your business inquiry from <strong>${d.company || 'your organization'}</strong>.`) +
      p('Our corporate wellness team will review your request and reach out within 24–48 hours to discuss how we can support your team\'s mental wellbeing.') +
      btn('Learn More About Our Business Services', 'https://www.innersparkafrica.com/for-business')
    ),
  }
}

function professionalApplication(d: Record<string, any>): EmailContent {
  return {
    subject: 'Professional Application Received — InnerSpark Africa',
    html: wrap(
      `Thank you, ${d.name || 'there'}!`,
      p(`We've received your application to join the InnerSpark professional network as a <strong>${d.specialty || 'specialist'}</strong>.`) +
      p('Our team will review your credentials and contact you within 5–7 business days.') +
      btn('Visit Our Website', 'https://www.innersparkafrica.com/for-professionals')
    ),
  }
}

function bookingConfirmation(d: Record<string, any>): EmailContent {
  const isConsultation = d.formType === 'consultation'
  return {
    subject: isConsultation ? 'Free Consultation Request — InnerSpark Africa' : 'Booking Request Received — InnerSpark Africa',
    html: wrap(
      isConsultation ? 'Your consultation request is received!' : 'Your booking request is received!',
      p(`Thank you, <strong>${d.name || 'there'}</strong>! We've received your ${isConsultation ? 'free consultation' : 'booking'} request.`) +
      box(
        detail('Preferred Day', d.preferredDay || 'N/A') +
        detail('Preferred Time', d.preferredTime || 'N/A') +
        detail('Payment Method', d.paymentMethod === 'mobile_money' ? 'Mobile Money' : 'Visa/Card')
      ) +
      p('Our team will reach out via WhatsApp to confirm your session details.') +
      p('If you need immediate support, call us at <strong>+256 792 085 773</strong>.')
    ),
  }
}

function backupEmail(d: Record<string, any>): EmailContent {
  return {
    subject: d.subject || `Data Backup — ${SITE}`,
    html: wrap(
      d.title || 'Data Backup',
      p(`Here is your requested data backup containing <strong>${d.totalRecords || 0}</strong> records.`) +
      (d.tableHtml || '') +
      p(`<em>Generated on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function contactInquiry(d: Record<string, any>): EmailContent {
  return {
    subject: `New Contact Inquiry: ${d.subject || 'General'}`,
    html: wrap(
      'New Contact Form Submission',
      box(
        detail('👤 Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A') +
        detail('📱 Phone', d.phone || 'Not provided') +
        detail('📋 Subject', d.subject || 'N/A')
      ) +
      `<div style="background:#f9f9f9;border-left:4px solid ${BRAND_COLOR};padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
        <p style="font-size:12px;color:#888;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
        <p style="font-size:14px;color:#333;margin:0;line-height:1.6;white-space:pre-wrap;">${(d.message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
      </div>` +
      btn(`Reply to ${d.name || 'Sender'}`, `mailto:${d.email || ''}`) +
      p(`<em>Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function careerApplicationNotify(d: Record<string, any>): EmailContent {
  return {
    subject: `New Career Application: ${d.position || 'General'}`,
    html: wrap(
      'New Career Application',
      box(
        detail('👤 Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A') +
        detail('📱 Phone', d.phone || 'Not provided') +
        detail('💼 Position', d.position || 'N/A') +
        detail('🎓 Specialization', d.specialization || 'N/A') +
        detail('📅 Experience', `${d.experience_years || 'N/A'} years`)
      ) +
      (d.cover_letter ? `<div style="background:#f9f9f9;border-left:4px solid ${BRAND_COLOR};padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
        <p style="font-size:12px;color:#888;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">Cover Letter</p>
        <p style="font-size:14px;color:#333;margin:0;line-height:1.6;white-space:pre-wrap;">${(d.cover_letter || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
      </div>` : '') +
      (d.resume_url ? btn('View Resume/CV', d.resume_url) : '') +
      btn(`Reply to ${d.name || 'Applicant'}`, `mailto:${d.email || ''}`) +
      p(`<em>Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function appWaitlistNotify(d: Record<string, any>): EmailContent {
  return {
    subject: 'New App Waitlist Signup',
    html: wrap(
      'New App Waitlist Signup',
      box(
        detail('👤 Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A')
      ) +
      p(`<em>Signed up on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function businessInquiryNotify(d: Record<string, any>): EmailContent {
  return {
    subject: `New Business Inquiry: ${d.company || 'Unknown Company'}`,
    html: wrap(
      'New Business Inquiry',
      box(
        detail('👤 Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A') +
        detail('🏢 Company', d.company || 'N/A') +
        detail('👥 Employees', d.employees || 'N/A')
      ) +
      (d.message ? `<div style="background:#f9f9f9;border-left:4px solid ${BRAND_COLOR};padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
        <p style="font-size:12px;color:#888;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
        <p style="font-size:14px;color:#333;margin:0;line-height:1.6;white-space:pre-wrap;">${(d.message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
      </div>` : '') +
      btn(`Reply to ${d.name || 'Sender'}`, `mailto:${d.email || ''}`) +
      p(`<em>Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function professionalApplicationNotify(d: Record<string, any>): EmailContent {
  return {
    subject: `New Professional Application: ${d.specialty || 'General'}`,
    html: wrap(
      'New Professional Application',
      box(
        detail('👤 Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A') +
        detail('📱 Phone', d.phone || 'Not provided') +
        detail('🩺 Specialty', d.specialty || 'N/A') +
        detail('📋 License #', d.licenseNumber || 'N/A')
      ) +
      (d.message ? `<div style="background:#f9f9f9;border-left:4px solid ${BRAND_COLOR};padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
        <p style="font-size:12px;color:#888;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
        <p style="font-size:14px;color:#333;margin:0;line-height:1.6;white-space:pre-wrap;">${(d.message || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
      </div>` : '') +
      btn(`Reply to ${d.name || 'Applicant'}`, `mailto:${d.email || ''}`) +
      p(`<em>Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function newsletterNotify(d: Record<string, any>): EmailContent {
  return {
    subject: 'New Newsletter Subscriber',
    html: wrap(
      'New Newsletter Subscriber',
      box(detail('📧 Email', d.email || 'N/A')) +
      p(`<em>Subscribed on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

function accountDeletionConfirmation(d: Record<string, any>): EmailContent {
  return {
    subject: "We've received your account deletion request — InnerSpark Africa",
    html: wrap(
      `Hi ${d.name || 'there'},`,
      p("We've received your account deletion request. Our team will verify and process it within <strong>7 days</strong>.") +
      box(
        `<p style="font-size:13px;font-weight:bold;color:${BRAND_COLOR};margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">What happens next</p>` +
        `<p style="font-size:14px;color:#333;margin:4px 0;line-height:1.6;">• Your account will be permanently deleted</p>` +
        `<p style="font-size:14px;color:#333;margin:4px 0;line-height:1.6;">• Personal data will be removed from our systems</p>` +
        `<p style="font-size:14px;color:#333;margin:4px 0;line-height:1.6;">• Active sessions will be terminated</p>` +
        `<p style="font-size:14px;color:#333;margin:4px 0;line-height:1.6;">• Some data may be retained where required by law</p>`
      ) +
      p(`If you didn't make this request or have questions, please contact us immediately at <a href="mailto:support@innersparkafrica.com" style="color:${BRAND_COLOR};">support@innersparkafrica.com</a>.`)
    ),
  }
}

function accountDeletionNotify(d: Record<string, any>): EmailContent {
  return {
    subject: `New Account Deletion Request: ${d.name || 'Unknown'}`,
    html: wrap(
      'New Account Deletion Request',
      box(
        detail('👤 Full Name', d.name || 'N/A') +
        detail('📧 Email', d.email || 'N/A') +
        detail('📱 Phone', d.phone || 'Not provided') +
        detail('📋 Reason', d.reason || 'Not provided')
      ) +
      (d.comments ? `<div style="background:#f9f9f9;border-left:4px solid ${BRAND_COLOR};padding:16px 20px;margin:0 0 24px;border-radius:0 8px 8px 0;">
        <p style="font-size:12px;color:#888;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.5px;">Additional Comments</p>
        <p style="font-size:14px;color:#333;margin:0;line-height:1.6;white-space:pre-wrap;">${(d.comments || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
      </div>` : '') +
      p('⚠️ <strong>Action required:</strong> Verify and process this deletion request within 7 days per Google Play compliance.') +
      btn(`Reply to ${d.name || 'User'}`, `mailto:${d.email || ''}`) +
      p(`<em>Submitted on ${new Date().toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Nairobi' })}</em>`)
    ),
  }
}

// ============== FINANCE EMAILS ==============

function invoiceEmail(d: Record<string, any>): EmailContent {
  const clientName = d.clientName || d.name || 'Valued Client'
  const invoiceNumber = d.invoiceNumber || 'INS-0000'
  const totalAmount = d.totalAmount || '0'
  const dueDate = d.dueDate || ''
  const issueDate = d.issueDate || new Date().toLocaleDateString('en-UG')
  const services = d.services || 'professional services'
  const paymentInstructions = d.paymentInstructions || 'Mobile Money (MTN): 0740 616 404 | Bank Transfer: 9030016556032'
  const items: Array<{ description: string; quantity: number; unit_price: number; total: number }> = d.items || []
  const subtotal = d.subtotal || totalAmount
  const taxAmount = d.taxAmount || '0'
  const taxRate = d.taxRate || 0
  const balanceDue = d.balanceDue || totalAmount
  const notes = d.notes || ''

  const itemsRows = items.length
    ? items.map(it => `
        <tr>
          <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:13px;color:#333;">${escapeHtml(it.description)}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:13px;color:#333;text-align:center;">${it.quantity}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:13px;color:#333;text-align:right;">UGX ${Number(it.unit_price).toLocaleString()}</td>
          <td style="padding:10px 8px;border-bottom:1px solid #eee;font-size:13px;color:#333;text-align:right;font-weight:600;">UGX ${Number(it.total).toLocaleString()}</td>
        </tr>`).join('')
    : `<tr><td colspan="4" style="padding:10px 8px;border-bottom:1px solid #eee;font-size:13px;color:#666;text-align:center;">${escapeHtml(services)}</td></tr>`

  const itemsTable = `
    <table style="width:100%;border-collapse:collapse;margin:8px 0 16px;background:#fff;border:1px solid #e5e5e5;border-radius:6px;overflow:hidden;">
      <thead>
        <tr style="background:${BRAND_COLOR};color:#fff;">
          <th style="padding:10px 8px;text-align:left;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Description</th>
          <th style="padding:10px 8px;text-align:center;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;width:60px;">Qty</th>
          <th style="padding:10px 8px;text-align:right;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Unit Price</th>
          <th style="padding:10px 8px;text-align:right;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;">Total</th>
        </tr>
      </thead>
      <tbody>${itemsRows}</tbody>
    </table>`

  const totalsBlock = `
    <table style="width:100%;margin:0 0 20px;">
      <tr><td style="padding:4px 8px;text-align:right;font-size:13px;color:#666;">Subtotal</td><td style="padding:4px 8px;text-align:right;font-size:13px;color:#333;width:120px;">UGX ${Number(subtotal).toLocaleString()}</td></tr>
      ${Number(taxAmount) > 0 ? `<tr><td style="padding:4px 8px;text-align:right;font-size:13px;color:#666;">Tax (${taxRate}%)</td><td style="padding:4px 8px;text-align:right;font-size:13px;color:#333;">UGX ${Number(taxAmount).toLocaleString()}</td></tr>` : ''}
      <tr><td style="padding:8px;text-align:right;font-size:15px;color:#1a1a1a;font-weight:700;border-top:2px solid ${BRAND_COLOR};">TOTAL</td><td style="padding:8px;text-align:right;font-size:15px;color:${BRAND_COLOR};font-weight:700;border-top:2px solid ${BRAND_COLOR};">UGX ${Number(totalAmount).toLocaleString()}</td></tr>
      ${Number(balanceDue) !== Number(totalAmount) ? `<tr><td style="padding:4px 8px;text-align:right;font-size:13px;color:#d97706;font-weight:600;">Balance Due</td><td style="padding:4px 8px;text-align:right;font-size:13px;color:#d97706;font-weight:600;">UGX ${Number(balanceDue).toLocaleString()}</td></tr>` : ''}
    </table>`

  return {
    subject: `Invoice ${invoiceNumber} from InnerSpark Africa — UGX ${Number(totalAmount).toLocaleString()}`,
    replyTo: 'finance@innersparkafrica.com',
    html: wrap(
      `Invoice ${invoiceNumber}`,
      p(`Dear ${escapeHtml(clientName)},`) +
      p(`Thank you for choosing <strong>InnerSpark Africa</strong>. Please find your invoice for <strong>${escapeHtml(services)}</strong> below. We truly appreciate your partnership.`) +
      box(
        detail('Invoice Number', invoiceNumber) +
        detail('Issue Date', issueDate) +
        detail('Due Date', dueDate)
      ) +
      itemsTable +
      totalsBlock +
      `<div style="background:#fff8e1;border-left:4px solid #d97706;padding:12px 16px;margin:0 0 20px;border-radius:4px;">
        <p style="font-size:13px;color:#92400e;margin:0 0 4px;font-weight:600;">💳 Payment Instructions</p>
        <p style="font-size:13px;color:#555;margin:0;line-height:1.6;">${escapeHtml(paymentInstructions).replace(/\n/g, '<br/>')}</p>
      </div>` +
      (notes ? p(`<strong>Notes:</strong> ${escapeHtml(notes)}`) : '') +
      p(`If you have any questions about this invoice, please reply to this email or contact us on WhatsApp at <strong>+256 792 085 773</strong>. Once payment is received, we will send a receipt confirmation.`) +
      p(`Best regards,<br/><strong>Finance Team</strong><br/>InnerSpark Africa`)
    ),
  }
}

function paymentReceiptEmail(d: Record<string, any>): EmailContent {
  const clientName = d.clientName || d.name || 'Valued Client'
  const invoiceNumber = d.invoiceNumber || 'INS-0000'
  const amountPaid = d.amountPaid || '0'
  const paymentDate = d.paymentDate || new Date().toLocaleDateString('en-UG')
  const paymentMethod = d.paymentMethod || 'Mobile Money'
  const reference = d.reference || ''
  const balanceDue = d.balanceDue || '0'

  return {
    subject: `Payment Received — ${invoiceNumber} | InnerSpark Africa`,
    replyTo: 'finance@innersparkafrica.com',
    html: wrap(
      `Payment Received ✓`,
      p(`Dear ${escapeHtml(clientName)},`) +
      p(`We have received your payment. Thank you for your prompt response and continued partnership with <strong>InnerSpark Africa</strong>.`) +
      box(
        detail('Invoice', invoiceNumber) +
        detail('Amount Paid', `UGX ${Number(amountPaid).toLocaleString()}`) +
        detail('Payment Date', paymentDate) +
        detail('Payment Method', paymentMethod.replace('_', ' ')) +
        (reference ? detail('Reference', reference) : '') +
        (Number(balanceDue) > 0
          ? detail('Outstanding Balance', `UGX ${Number(balanceDue).toLocaleString()}`)
          : detail('Status', '✅ Fully Paid'))
      ) +
      p(`This email serves as your official receipt. Please keep it for your records.`) +
      p(`Best regards,<br/><strong>Finance Team</strong><br/>InnerSpark Africa`)
    ),
  }
}

function escapeHtml(s: string): string {
  if (!s) return ''
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;')
}
