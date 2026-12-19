import * as React from 'npm:react@18.3.1'
import { renderAsync } from 'npm:@react-email/components@0.0.22'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { TEMPLATES } from '../_shared/transactional-email-templates/registry.ts'
import { recentlySubmitted, signedInTeamMember } from '../_shared/recipient-binding.ts'
import { isEmail } from '../_shared/authz.ts'
import { pesapalStatus, isCompleted, isTrackingId } from '../_shared/pesapal.ts'

// Templates a visitor's own form may trigger, and only for the address they just gave us.
const FORM_CONFIRMATION_TEMPLATES = new Set(['contact-confirmation', 'b2b-company-confirmation', 'mindcheck-results'])

// Configuration baked in at scaffold time — do NOT change these manually.
// To update, re-run the email domain setup flow.
const SITE_NAME = "InnerSpark Africa"
// We send via Resend directly through the Lovable connector gateway because
// Lovable Emails domain (notify.innersparkafrica.com) failed DNS verification
// and rejects sends with "Emails disabled for this project". The Resend
// connector authenticates the verified innersparkafrica.com sender domain.
const FROM_ADDRESS = `${SITE_NAME} <noreply@innersparkafrica.com>`
const REPLY_TO = "info@innersparkafrica.com"
const ADMIN_NOTIFICATION_EMAIL = "info@innersparkafrica.com"
const RESEND_GATEWAY_URL = "https://connector-gateway.lovable.dev/resend"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
}

// Generate a cryptographically random 32-byte hex token
function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

// Auth note: this function uses verify_jwt = true in config.toml, so Supabase's
// gateway validates the caller's JWT (anon or service_role) before the request
// reaches this code. No in-function auth check is needed.

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing required environment variables')
    return new Response(
      JSON.stringify({ error: 'Server configuration error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // Parse request body
  let templateName: string
  let recipientEmail: string
  let idempotencyKey: string
  let messageId: string
  let templateData: Record<string, any> = {}
  let orderTrackingId: unknown = null
  try {
    const body = await req.json()
    templateName = body.templateName || body.template_name
    recipientEmail = body.recipientEmail || body.recipient_email
    messageId = crypto.randomUUID()
    orderTrackingId = body.orderTrackingId || body.order_tracking_id || null
    idempotencyKey = body.idempotencyKey || body.idempotency_key || messageId
    if (body.templateData && typeof body.templateData === 'object') {
      templateData = body.templateData
    }
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON in request body' }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  if (!templateName) {
    return new Response(
      JSON.stringify({ error: 'templateName is required' }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // 1. Look up template from registry (early — needed to resolve recipient)
  const template = TEMPLATES[templateName]

  if (!template) {
    console.error('Template not found in registry', { templateName })
    return new Response(
      JSON.stringify({
        error: `Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(', ')}`,
      }),
      {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // Resolve effective recipient: template-level `to` takes precedence over
  // the caller-provided recipientEmail. This allows notification templates
  // to always send to a fixed address (e.g., site owner from env var).
  const effectiveRecipient = template.to || recipientEmail

  if (!effectiveRecipient) {
    return new Response(
      JSON.stringify({
        error: 'recipientEmail is required (unless the template defines a fixed recipient)',
      }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // Create Supabase client with service role (bypasses RLS)
  const supabase = createClient(supabaseUrl, supabaseServiceKey)

  // Who may send this email. Team members (staff, active therapists, company HR)
  // may send any template. Everyone else may only cause:
  //  - a form confirmation to an address that was just submitted through a site form,
  //  - screening results to an address that belongs to a registered employee,
  //  - a payment receipt for a payment the payment provider confirms as completed.
  const deny = (status: number, error: string) =>
    new Response(JSON.stringify({ error }), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  const quietSkip = () =>
    new Response(JSON.stringify({ success: true, skipped: true }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  if (!isEmail(effectiveRecipient)) return deny(400, 'A valid recipientEmail is required')
  const teamMember = template.to ? { userId: 'fixed-recipient' } : await signedInTeamMember(req)
  if (!teamMember) {
    if (FORM_CONFIRMATION_TEMPLATES.has(templateName)) {
      if (!(await recentlySubmitted(effectiveRecipient))) return quietSkip()
    } else if (templateName === 'b2b-employee-results') {
      const { data: emp } = await supabase
        .from('corporate_employees')
        .select('id')
        .ilike('email', effectiveRecipient.replace(/[\\%_]/g, (c: string) => `\\${c}`))
        .limit(1)
      if (!emp || emp.length === 0) return quietSkip()
    } else if (templateName === 'payment-receipt') {
      if (!isTrackingId(orderTrackingId)) return deny(403, 'Payment could not be confirmed')
      try {
        const paid = await pesapalStatus(orderTrackingId)
        if (!isCompleted(paid)) return deny(403, 'Payment could not be confirmed')
        // The receipt shows what the payment provider recorded, not what the request claims.
        if (paid.amount != null) templateData.amount = paid.amount
        if (paid.currency) templateData.currency = paid.currency
        if (paid.merchant_reference) templateData.merchantReference = paid.merchant_reference
        idempotencyKey = `receipt-${orderTrackingId}`
      } catch {
        return deny(502, 'Payment could not be confirmed')
      }
    } else {
      return deny(401, 'Sign-in required')
    }
  }

  // 2. Check suppression list (fail-closed: if we can't verify, don't send)
  const { data: suppressed, error: suppressionError } = await supabase
    .from('suppressed_emails')
    .select('id')
    .eq('email', effectiveRecipient.toLowerCase())
    .maybeSingle()

  if (suppressionError) {
    console.error('Suppression check failed — refusing to send', { error: suppressionError?.message })
    return new Response(
      JSON.stringify({ error: 'Failed to verify suppression status' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  if (suppressed) {
    // Log the suppressed attempt
    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: 'suppressed',
    })

    console.log('Email suppressed', { templateName })
    return new Response(
      JSON.stringify({ success: false, reason: 'email_suppressed' }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // 3. Get or create unsubscribe token (one token per email address)
  const normalizedEmail = effectiveRecipient.toLowerCase()
  let unsubscribeToken: string

  // Check for existing token for this email
  const { data: existingToken, error: tokenLookupError } = await supabase
    .from('email_unsubscribe_tokens')
    .select('token, used_at')
    .eq('email', normalizedEmail)
    .maybeSingle()

  if (tokenLookupError) {
    console.error('Token lookup failed', { error: tokenLookupError?.message })
    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: 'failed',
      error_message: 'Failed to look up unsubscribe token',
    })
    return new Response(
      JSON.stringify({ error: 'Failed to prepare email' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  if (existingToken && !existingToken.used_at) {
    // Reuse existing unused token
    unsubscribeToken = existingToken.token
  } else if (!existingToken) {
    // Create new token — upsert handles concurrent inserts gracefully
    unsubscribeToken = generateToken()
    const { error: tokenError } = await supabase
      .from('email_unsubscribe_tokens')
      .upsert(
        { token: unsubscribeToken, email: normalizedEmail },
        { onConflict: 'email', ignoreDuplicates: true }
      )

    if (tokenError) {
      console.error('Failed to create unsubscribe token', {
        error: tokenError,
      })
      await supabase.from('email_send_log').insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: effectiveRecipient,
        status: 'failed',
        error_message: 'Failed to create unsubscribe token',
      })
      return new Response(
        JSON.stringify({ error: 'Failed to prepare email' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }

    // If another request raced us, our upsert was silently ignored.
    // Re-read to get the actual stored token.
    const { data: storedToken, error: reReadError } = await supabase
      .from('email_unsubscribe_tokens')
      .select('token')
      .eq('email', normalizedEmail)
      .maybeSingle()

    if (reReadError || !storedToken) {
      console.error('Failed to read back unsubscribe token after upsert', { error: reReadError?.message })
      await supabase.from('email_send_log').insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: effectiveRecipient,
        status: 'failed',
        error_message: 'Failed to confirm unsubscribe token storage',
      })
      return new Response(
        JSON.stringify({ error: 'Failed to prepare email' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      )
    }
    unsubscribeToken = storedToken.token
  } else {
    // Token exists but is already used — email should have been caught by suppression check above.
    // This is a safety fallback; log and skip sending.
    console.warn('Unsubscribe token already used but email not suppressed', { templateName })
    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: 'suppressed',
      error_message:
        'Unsubscribe token used but email missing from suppressed list',
    })
    return new Response(
      JSON.stringify({ success: false, reason: 'email_suppressed' }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }

  // 4. Render React Email template to HTML and plain text
  const html = await renderAsync(
    React.createElement(template.component, templateData)
  )
  const plainText = await renderAsync(
    React.createElement(template.component, templateData),
    { plainText: true }
  )

  // Resolve subject — supports static string or dynamic function
  const resolvedSubject =
    typeof template.subject === 'function'
      ? template.subject(templateData)
      : template.subject

  // 5. Send directly via Resend (through Lovable connector gateway).
  // Log pending first so we always have a record.
  await supabase.from('email_send_log').insert({
    message_id: messageId,
    template_name: templateName,
    recipient_email: effectiveRecipient,
    status: 'pending',
  })

  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')

  if (!RESEND_API_KEY) {
    const err = 'Missing RESEND_API_KEY'
    console.error(err)
    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: 'failed',
      error_message: err,
    })
    return new Response(JSON.stringify({ error: err }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  // Append unsubscribe footer (Lovable Emails normally appends this — we replicate it)
  const unsubUrl = `${supabaseUrl}/functions/v1/handle-email-unsubscribe?token=${unsubscribeToken}`
  const footerHtml = `<div style="font-family:Arial,sans-serif;font-size:11px;color:#999;text-align:center;padding:20px 0;border-top:1px solid #eee;margin-top:24px">You're receiving this because you interacted with ${SITE_NAME}. <a href="${unsubUrl}" style="color:#999;text-decoration:underline">Unsubscribe</a>.</div>`
  const finalHtml = html.includes('</body>')
    ? html.replace('</body>', `${footerHtml}</body>`)
    : html + footerHtml
  const finalText = `${plainText}\n\n---\nUnsubscribe: ${unsubUrl}`

  // Build recipient list — for some critical templates also BCC the admin so
  // the team has a copy in case the primary recipient never reports back.
  const adminCcTemplates = new Set([
    'contact-confirmation',
    'training-confirmation',
    'account-credentials',
  ])
  const bcc = adminCcTemplates.has(templateName) ? [ADMIN_NOTIFICATION_EMAIL] : undefined

  // Retry up to 3x for transient failures
  let lastError: string | null = null
  let providerMessageId: string | null = null
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const resp = await fetch(`${RESEND_GATEWAY_URL}/emails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Deno.env.get('LOVABLE_API_KEY')}`,
          'X-Connection-Api-Key': RESEND_API_KEY,
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          from: FROM_ADDRESS,
          to: [effectiveRecipient],
          bcc,
          reply_to: REPLY_TO,
          subject: resolvedSubject,
          html: finalHtml,
          text: finalText,
          headers: {
            'List-Unsubscribe': `<${unsubUrl}>`,
            'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
          },
          tags: [{ name: 'template', value: templateName.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 50) }],
        }),
      })
      const data = await resp.json().catch(() => ({}))
      if (resp.ok && data?.id) {
        providerMessageId = data.id
        break
      }
      lastError = `Resend ${resp.status}: ${JSON.stringify(data).slice(0, 500)}`
      // Don't retry on 4xx (other than 429)
      if (resp.status >= 400 && resp.status < 500 && resp.status !== 429) break
    } catch (e) {
      lastError = e instanceof Error ? e.message : String(e)
    }
    if (attempt < 3) await new Promise(r => setTimeout(r, 500 * attempt))
  }

  if (!providerMessageId) {
    console.error('Resend send failed', { templateName, lastError })
    await supabase.from('email_send_log').insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: 'failed',
      error_message: lastError || 'Unknown send failure',
    })
    return new Response(JSON.stringify({ error: 'Failed to send email' }), {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  await supabase.from('email_send_log').insert({
    message_id: messageId,
    template_name: templateName,
    recipient_email: effectiveRecipient,
    status: 'sent',
    metadata: { provider: 'resend', provider_message_id: providerMessageId, bcc_admin: !!bcc },
  })

  console.log('Transactional email sent via Resend', { templateName, providerMessageId })

  return new Response(
    JSON.stringify({ success: true, provider: 'resend', id: providerMessageId }),
    {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    }
  )
})
