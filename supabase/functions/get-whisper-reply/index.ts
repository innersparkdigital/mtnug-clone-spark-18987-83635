import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const url = new URL(req.url)
    const token = url.searchParams.get('token') || (await safeJson(req))?.token
    if (!token || token.length < 8) {
      return json({ error: 'Token required' }, 400)
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const { data, error } = await admin.rpc('get_whisper_by_token', { _token: token })
    if (error) {
      console.error('rpc error', error)
      return json({ error: 'Lookup failed' }, 500)
    }
    if (!data) return json({ error: 'Not found' }, 404)

    const whisper = data as Record<string, any>

    // Audio is served through this function, which re-checks the whisper on every
    // request. Once a whisper or its reply is removed, the audio stops playing at once.
    if (url.searchParams.get('audio') === '1') {
      if (!whisper.reply_audio_path) return json({ error: 'Not found' }, 404)
      const { data: file, error: dlErr } = await admin.storage.from('whispers').download(whisper.reply_audio_path)
      if (dlErr || !file) return json({ error: 'Not found' }, 404)
      const all = new Uint8Array(await file.arrayBuffer())
      const type = file.type || 'audio/webm'
      const base = { ...corsHeaders, 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' }
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '')
      if (range && (range[1] || range[2])) {
        let start = range[1] ? parseInt(range[1], 10) : Math.max(0, all.length - parseInt(range[2], 10))
        let end = range[1] && range[2] ? parseInt(range[2], 10) : all.length - 1
        if (Number.isNaN(start) || start >= all.length) {
          return new Response(null, { status: 416, headers: { ...base, 'Content-Range': `bytes */${all.length}` } })
        }
        end = Math.min(end, all.length - 1)
        start = Math.max(0, start)
        return new Response(all.subarray(start, end + 1), {
          status: 206,
          headers: { ...base, 'Content-Range': `bytes ${start}-${end}/${all.length}`, 'Content-Length': String(end - start + 1) },
        })
      }
      return new Response(all, { status: 200, headers: { ...base, 'Content-Length': String(all.length) } })
    }

    const replyAudioUrl: string | null = whisper.reply_audio_path
      ? `${Deno.env.get('SUPABASE_URL')}/functions/v1/get-whisper-reply?token=${encodeURIComponent(token)}&audio=1`
      : null

    return json({
      status: whisper.status,
      reply_text: whisper.reply_text,
      reply_audio_url: replyAudioUrl,
      reply_sent_at: whisper.reply_sent_at,
      created_at: whisper.created_at,
      duration_seconds: whisper.duration_seconds,
    })
  } catch (e) {
    console.error(e)
    return json({ error: 'Unexpected error' }, 500)
  }
})

async function safeJson(req: Request) {
  try { return await req.json() } catch { return null }
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}