import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'
import { escapeHtml } from '../_shared/authz.ts'
import { sniffAudio } from '../_shared/uploads.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const FROM_EMAIL = 'InnerSpark Whisper <info@innersparkafrica.com>'
const ADMIN_EMAIL = 'info@innersparkafrica.com'
const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'
const LOGO_URL = 'https://hnjpsvpudwwyzrrwzbpa.supabase.co/storage/v1/object/public/email-assets/logo.png'
const FOOTER_BANNER_URL = 'https://hnjpsvpudwwyzrrwzbpa.supabase.co/storage/v1/object/public/email-assets/footer-banner.png'
const SITE_URL = 'https://www.innersparkafrica.com'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders })
  }

  try {
    const form = await req.formData()
    const emailRaw = String(form.get('email') || '').trim().toLowerCase()
    const whatsappRaw = String(form.get('whatsapp_number') || '').trim()
    const replyChannel = (String(form.get('reply_channel') || 'whatsapp').toLowerCase() === 'email') ? 'email' : 'whatsapp'
    const audio = form.get('audio') as File | null
    const duration = Number(form.get('duration') || 0)
    const language = String(form.get('language') || 'en').replace(/[^A-Za-z-]/g, '').slice(0, 12) || 'en'
    const topicHint = String(form.get('topic_hint') || '').slice(0, 200)

    // Validation: require either WhatsApp number or email based on chosen channel
    let email: string | null = null
    let whatsapp: string | null = null
    if (replyChannel === 'email') {
      if (!emailRaw || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
        return jsonError('A valid email is required', 400)
      }
      email = emailRaw
    } else {
      // Normalize WhatsApp number: keep digits and leading +
      const cleaned = whatsappRaw.replace(/[^\d+]/g, '')
      if (!cleaned || cleaned.replace(/\D/g, '').length < 9) {
        return jsonError('A valid WhatsApp number is required', 400)
      }
      whatsapp = cleaned.startsWith('+') ? cleaned : `+${cleaned.replace(/^0+/, '256')}`
      if (emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) email = emailRaw
    }
    if (!audio || !(audio instanceof File)) {
      return jsonError('Audio recording is required', 400)
    }
    if (audio.size > 15 * 1024 * 1024) {
      return jsonError('Recording is too large (max 15MB / ~3 minutes)', 400)
    }
    if (duration > 0 && duration > 240) {
      return jsonError('Recording too long (max 3 minutes)', 400)
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // The file must really be an audio recording; its type is read from the file
    // itself, not from what the sender says it is.
    const bytes = new Uint8Array(await audio.arrayBuffer())
    const kind = sniffAudio(bytes)
    if (!kind) {
      return jsonError('That file is not a supported audio recording.', 400)
    }
    const mime = kind.mime
    const ext = kind.ext

    const folder = new Date().toISOString().slice(0, 10) // yyyy-mm-dd
    const fileName = `${folder}/user-${crypto.randomUUID()}.${ext}`

    const { error: upErr } = await supabase.storage
      .from('whispers')
      .upload(fileName, bytes, { contentType: mime, upsert: false })
    if (upErr) {
      console.error('Storage upload failed', upErr)
      return jsonError('Could not save recording. Please try again.', 500)
    }

    const { data: row, error: insErr } = await supabase
      .from('whispers')
      .insert({
        email,
        whatsapp_number: whatsapp,
        reply_channel: replyChannel,
        audio_path: fileName,
        duration_seconds: duration > 0 ? Math.round(duration) : null,
        language,
        topic_hint: topicHint || null,
        user_agent: req.headers.get('user-agent') || null,
      })
      .select('id, public_token')
      .single()

    if (insErr || !row) {
      console.error('Insert whisper failed', insErr)
      return jsonError('Could not register your whisper. Please try again.', 500)
    }

    // Newsletter auto-enroll (silent) — only when we have an email
    if (email) {
      try {
        await supabase.from('newsletter_subscribers').upsert(
          { email, is_active: true },
          { onConflict: 'email', ignoreDuplicates: true }
        )
      } catch (e) { console.warn('newsletter upsert failed', e) }
    }

    const replyUrl = `https://www.innersparkafrica.com/whisper/${row.public_token}`

    // Fire-and-forget emails
    if (email) {
      sendEmail({
        to: email,
        subject: 'Your Whisper has been received 🤍',
        html: userEmailHtml(replyUrl, row.public_token),
      }).catch((e) => console.error('user email failed', e))
    }

    const fromLabel = whatsapp ? `WhatsApp ${whatsapp}` : (email || 'anonymous')
    sendEmail({
      to: ADMIN_EMAIL,
      subject: `🎙️ New Whisper from ${fromLabel}`.replace(/[\r\n]+/g, ' ').slice(0, 150),
      html: adminEmailHtml(fromLabel, duration, topicHint, row.public_token),
    }).catch((e) => console.error('admin email failed', e))

    return new Response(
      JSON.stringify({ success: true, public_token: row.public_token, reply_url: replyUrl, reply_channel: replyChannel }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (e) {
    console.error('submit-whisper error', e)
    return jsonError('Unexpected error', 500)
  }
})

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
  if (!LOVABLE_API_KEY || !RESEND_API_KEY) return
  await fetch(`${GATEWAY_URL}/emails`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${LOVABLE_API_KEY}`,
      'X-Connection-Api-Key': RESEND_API_KEY,
    },
    body: JSON.stringify({ from: FROM_EMAIL, to: [to], subject, html }),
  })
}

function userEmailHtml(replyUrl: string, token: string) {
  const fnBase = `${Deno.env.get('SUPABASE_URL')}/functions/v1/whisper-cta`
  const bookUrl = `${fnBase}?t=${encodeURIComponent(token)}&a=cta_book`
  const talkUrl = `${fnBase}?t=${encodeURIComponent(token)}&a=cta_talk`
  return `
    <div style="background:#f3f4f6;padding:24px 0;font-family:system-ui,Segoe UI,Arial,sans-serif;color:#1f2937">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.04)">
        <div style="background:#0a4a8a;padding:20px;text-align:center">
          <div style="display:inline-block;background:#ffffff;padding:10px 16px;border-radius:12px">
            <img src="${LOGO_URL}" alt="InnerSpark Africa" style="height:40px;display:block" />
          </div>
          <h1 style="margin:16px 0 0;font-size:22px;color:#ffffff;font-weight:600">We hear you. 🤍</h1>
        </div>
        <div style="padding:28px">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.6">
            Your Whisper has been safely received. A licensed therapist from InnerSpark Africa will listen
            carefully and reply with a personal voice note within <strong>24 hours</strong>.
          </p>
          <p style="margin:0 0 16px;font-size:16px;line-height:1.6">
            You'll be notified by email the moment your reply is ready. You can also check anytime:
          </p>
          <p style="text-align:center;margin:24px 0">
            <a href="${replyUrl}" style="background:#0a4a8a;color:#fff;text-decoration:none;padding:12px 24px;border-radius:999px;font-weight:600;display:inline-block">
              View my Whisper
            </a>
          </p>
          <div style="margin:28px 0 8px;padding:20px;background:#f3f6fb;border-radius:12px;text-align:center">
            <p style="margin:0 0 12px;font-size:15px;color:#1f2937;font-weight:600">
              Don't want to wait? Talk to a therapist now.
            </p>
            <p style="margin:0 0 16px;font-size:14px;color:#4b5563;line-height:1.5">
              Book a private session or chat one-on-one with a licensed therapist today.
            </p>
            <a href="${bookUrl}" style="background:#0a4a8a;color:#fff;text-decoration:none;padding:12px 26px;border-radius:999px;font-weight:600;display:inline-block;margin:0 4px 8px">
              Book a Therapist
            </a>
            <a href="${talkUrl}" style="background:#ffffff;color:#0a4a8a;text-decoration:none;padding:11px 24px;border-radius:999px;font-weight:600;display:inline-block;border:1.5px solid #0a4a8a;margin:0 4px 8px">
              Talk to a Therapist
            </a>
          </div>
          <p style="font-size:13px;color:#6b7280;margin:20px 0 0">
            Your Whisper is anonymous to the public — no name, no profile. Only our small team of licensed
            therapists can listen, and only for the purpose of replying to you.
          </p>
          <p style="font-size:13px;color:#6b7280;margin:14px 0 0">
            If you are in immediate crisis, please call your local emergency line or reach us on WhatsApp:
            <a href="https://wa.me/256792085773" style="color:#0a4a8a">+256 792 085 773</a>.
          </p>
        </div>
        <a href="${SITE_URL}" style="display:block">
          <img src="${FOOTER_BANNER_URL}" alt="InnerSpark Africa" style="width:100%;display:block" />
        </a>
        <div style="padding:16px 28px;text-align:center;background:#fafafa">
          <p style="font-size:12px;color:#9ca3af;margin:0">
            Sent with care by InnerSpark Africa.
          </p>
        </div>
      </div>
    </div>
  `
}

function adminEmailHtml(email: string, duration: number, topic: string, token: string) {
  return `
    <div style="font-family:system-ui,Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
      <h2 style="color:#0a4a8a">🎙️ New Whisper received</h2>
      <p><strong>From:</strong> ${escapeHtml(email)}</p>
      <p><strong>Duration:</strong> ${Number(duration) ? Math.round(Number(duration)) + 's' : 'unknown'}</p>
      <p><strong>Topic hint:</strong> ${escapeHtml(topic || '—')}</p>
      <p><strong>Token:</strong> ${escapeHtml(token)}</p>
      <p style="margin-top:20px">
        <a href="https://www.innersparkafrica.com/learning/admin-dashboard?tab=whispers"
           style="background:#0a4a8a;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px">
          Open Whisper inbox
        </a>
      </p>
    </div>
  `
}