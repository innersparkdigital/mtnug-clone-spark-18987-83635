import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'
import { escapeHtml, isEmail } from "../_shared/authz.ts"

const SITE_URL = 'https://www.innersparkafrica.com'
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  try {
    const url = new URL(req.url)
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

    // POST: HR submitted the interest form
    if (req.method === 'POST') {
      const body = await req.json().catch(() => ({}))
      const { report_id, service_id, contact_name, contact_email, contact_phone, message, preferred_mode } = body || {}
      const isUuid = (v: unknown) => typeof v === 'string' && /^[0-9a-f-]{36}$/i.test(v)
      if (!isUuid(report_id) || !isUuid(service_id) || !isEmail(contact_email)) {
        return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
      }
      const { data: report } = await supabase.from('corporate_reports').select('id, company_id, sent_at, recommended_service_ids').eq('id', report_id).maybeSingle()
      // The request must come from a report we actually sent, and may only be for a
      // service that report recommended to that company.
      const recommended: string[] = Array.isArray(report?.recommended_service_ids) ? report!.recommended_service_ids : []
      if (!report?.company_id || !report.sent_at || !recommended.includes(service_id)) {
        return new Response(JSON.stringify({ error: 'This request link is not valid' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
      }
      const clip = (v: unknown, n: number) => (v == null ? null : String(v).slice(0, n))
      const { data: service } = await supabase.from('corporate_service_catalog').select('id, name, description, physical_price, virtual_price, per_employee_price, unit_label').eq('id', service_id).maybeSingle()
      let companyName = 'Unknown company'
      if (report?.company_id) {
        const { data: company } = await supabase.from('corporate_companies').select('name').eq('id', report.company_id).maybeSingle()
        if (company) companyName = company.name
      }
      await supabase.from('corporate_service_interests').insert({
        report_id, company_id: report?.company_id, service_id,
        service_name_snapshot: service?.name || 'Unknown service',
        contact_name: clip(contact_name, 200), contact_email, contact_phone: clip(contact_phone, 40), message: clip(message, 4000), preferred_mode: clip(preferred_mode, 60),
        submitted: true,
        ip_address: req.headers.get('x-forwarded-for') || null,
        user_agent: req.headers.get('user-agent') || null,
      })
      if (RESEND_API_KEY && service) {
        const html = `
          <div style="font-family: Arial, sans-serif; max-width: 620px;">
            <h2 style="color:#5B6ABF">🔔 Service request from ${escapeHtml(companyName)}</h2>
            <p><strong>${escapeHtml(companyName)}</strong> submitted a request for a recommended service:</p>
            <div style="background:#eff2ff;border-left:4px solid #5B6ABF;padding:14px 18px;border-radius:6px;margin:14px 0">
              <div style="font-size:18px;font-weight:700;color:#1a1a1a">${escapeHtml(service.name)}</div>
              ${preferred_mode ? `<div style="margin-top:6px;color:#555"><strong>Preferred mode:</strong> ${escapeHtml(preferred_mode)}</div>` : ''}
            </div>
            <p><strong>Contact</strong><br/>
              ${escapeHtml(contact_name || '—')}<br/>
              ${escapeHtml(contact_email || '—')}<br/>
              ${escapeHtml(contact_phone || '—')}
            </p>
            ${message ? `<p><strong>Message:</strong><br/>${escapeHtml(message)}</p>` : ''}
            <p style="color:#666;font-size:12px">Submitted ${new Date().toLocaleString('en-GB', { timeZone: 'Africa/Nairobi' })} (Nairobi)</p>
            <p><a href="https://www.innersparkafrica.com/corporate-admin" style="background:#5B6ABF;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Open Corporate Admin →</a></p>
          </div>`
        await fetch('https://connector-gateway.lovable.dev/resend/emails', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${Deno.env.get('LOVABLE_API_KEY')}`, 'X-Connection-Api-Key': RESEND_API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: 'InnerSpark Africa <noreply@innersparkafrica.com>',
            to: ['info@innersparkafrica.com'],
            reply_to: contact_email,
            subject: `🔔 ${companyName} requested: ${service.name}`.replace(/[\r\n]+/g, ' ').slice(0, 200),
            html,
          }),
        }).catch((e) => console.error('Resend alert failed', e))
      }
      return new Response(JSON.stringify({ ok: true }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
    }

    // GET: log click then redirect HR to the in-app request form
    const reportId = url.searchParams.get('report_id')
    const serviceId = url.searchParams.get('service_id')
    const uuidRe = /^[0-9a-f-]{36}$/i
    if (!reportId || !serviceId || !uuidRe.test(reportId) || !uuidRe.test(serviceId)) {
      return new Response('Missing parameters', { status: 400 })
    }
    const { data: report } = await supabase
      .from('corporate_reports')
      .select('id, company_id, sent_at, recommended_service_ids')
      .eq('id', reportId)
      .maybeSingle()

    const { data: service } = await supabase
      .from('corporate_service_catalog')
      .select('id, name, description')
      .eq('id', serviceId)
      .maybeSingle()

    // Only count a click that comes from a report we sent, for a service it recommended.
    const recommendedIds: string[] = Array.isArray(report?.recommended_service_ids) ? report!.recommended_service_ids : []
    if (report?.company_id && report.sent_at && recommendedIds.includes(serviceId)) {
      await supabase.from('corporate_service_interests').insert({
        report_id: reportId,
        company_id: report.company_id,
        service_id: serviceId,
        service_name_snapshot: service?.name || 'Unknown service',
        ip_address: req.headers.get('x-forwarded-for') || null,
        user_agent: req.headers.get('user-agent') || null,
      })
    }

    // Redirect HR to the in-app form so they can submit a real request
    const redirectTo = `${SITE_URL}/corporate/service-request?report_id=${reportId}&service_id=${serviceId}`
    return new Response(null, { status: 302, headers: { Location: redirectTo } })
  } catch (e) {
    console.error('track-service-interest error', e)
    return new Response('Error', { status: 500 })
  }
})