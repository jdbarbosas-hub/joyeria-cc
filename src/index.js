import { HTML } from './app.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // ============ SERVE APP ============
      if (path === '/' || path === '') {
        return new Response(HTML, {
          headers: { 'Content-Type': 'text/html;charset=utf-8', ...corsHeaders }
        });
      }

      // ============ SETTINGS ============
      if (path === '/api/settings' && request.method === 'GET') {
        const settings = await env.KV.get('settings', 'json') || {};
        return json({ ok: true, settings }, corsHeaders);
      }

      if (path === '/api/settings' && request.method === 'POST') {
        const body = await request.json();
        const current = await env.KV.get('settings', 'json') || {};
        const updated = { ...current, ...body };
        await env.KV.put('settings', JSON.stringify(updated));
        return json({ ok: true, settings: updated }, corsHeaders);
      }

      // ============ AUTH (simple PIN) ============
      if (path === '/api/auth' && request.method === 'POST') {
        const { pin } = await request.json();
        const settings = await env.KV.get('settings', 'json') || {};
        if (!settings.pin || settings.pin === pin) {
          return json({ ok: true }, corsHeaders);
        }
        return json({ ok: false, error: 'PIN incorrecto' }, corsHeaders, 401);
      }

      // ============ REMOVE BACKGROUND (OpenAI) ============
      if (path === '/api/remove-bg' && request.method === 'POST') {
        const settings = await env.KV.get('settings', 'json') || {};
        if (!settings.openaiKey) {
          return json({ ok: false, error: 'Configura tu API Key de OpenAI en Settings' }, corsHeaders, 400);
        }

        const { image, prompt } = await request.json();
        // image is base64 data URL

        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        const imageBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));

        // Use OpenAI images/edits with gpt-image-1
        const formData = new FormData();
        formData.append('model', 'gpt-image-1');
        formData.append('image', new Blob([imageBytes], { type: 'image/png' }), 'photo.png');
        formData.append('prompt', prompt || 'Remove the background completely from this product photo. Keep only the product item with all its details, reflections, and textures perfectly preserved. Place it on a pure white background. The result should look like a professional product photo for e-commerce.');
        formData.append('size', '1024x1024');
        formData.append('response_format', 'b64_json');

        const resp = await fetch('https://api.openai.com/v1/images/edits', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${settings.openaiKey}` },
          body: formData,
        });

        if (!resp.ok) {
          const err = await resp.text();
          console.error('OpenAI error:', err);
          return json({ ok: false, error: `Error de OpenAI: ${resp.status}` }, corsHeaders, 500);
        }

        const result = await resp.json();
        const b64 = result.data?.[0]?.b64_json;
        if (!b64) {
          return json({ ok: false, error: 'OpenAI no devolvió imagen' }, corsHeaders, 500);
        }

        return json({ ok: true, image: `data:image/png;base64,${b64}` }, corsHeaders);
      }

      // ============ GENERATE SEO (OpenAI Vision) ============
      if (path === '/api/seo' && request.method === 'POST') {
        const settings = await env.KV.get('settings', 'json') || {};
        if (!settings.openaiKey) {
          return json({ ok: false, error: 'Configura tu API Key de OpenAI en Settings' }, corsHeaders, 400);
        }

        const { image, businessName } = await request.json();
        const name = businessName || settings.businessName || 'Joyería';

        const resp = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${settings.openaiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [{
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: `Eres un experto en SEO y marketing para joyerías y bisutería. Analiza esta foto de producto de "${name}" y genera:

1. **description**: Una descripción atractiva para Instagram (2-3 líneas, con emojis, en español)
2. **hashtags**: 15-20 hashtags relevantes en español e inglés (formato: #joyeria #jewelry etc)
3. **altText**: Texto alternativo para SEO web (descriptivo, en español, 1 línea)
4. **filename**: Nombre de archivo SEO-friendly (sin extensión, formato: producto-material-detalle)
5. **title**: Título corto para catálogo (1 línea)

Responde SOLO en JSON válido con esas 5 claves. Sin markdown, sin backticks.`
                },
                {
                  type: 'image_url',
                  image_url: { url: image, detail: 'low' }
                }
              ]
            }],
            max_tokens: 500,
            temperature: 0.7,
          }),
        });

        if (!resp.ok) {
          const err = await resp.text();
          console.error('OpenAI SEO error:', err);
          return json({ ok: false, error: `Error de OpenAI: ${resp.status}` }, corsHeaders, 500);
        }

        const result = await resp.json();
        const content = result.choices?.[0]?.message?.content || '';

        try {
          // Try to parse JSON from the response
          const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
          const seo = JSON.parse(cleaned);
          return json({ ok: true, seo }, corsHeaders);
        } catch (e) {
          return json({ ok: true, seo: { description: content, hashtags: '', altText: '', filename: 'producto', title: '' } }, corsHeaders);
        }
      }

      // ============ GALLERY ============
      if (path === '/api/gallery' && request.method === 'GET') {
        const list = await env.R2.list({ limit: 100, prefix: 'gallery/' });
        const items = list.objects.map(obj => ({
          key: obj.key,
          name: obj.key.replace('gallery/', ''),
          size: obj.size,
          uploaded: obj.uploaded,
          meta: obj.customMetadata || {},
        }));
        // Sort newest first
        items.sort((a, b) => new Date(b.uploaded) - new Date(a.uploaded));
        return json({ ok: true, items }, corsHeaders);
      }

      if (path === '/api/gallery' && request.method === 'POST') {
        const { image, filename, metadata } = await request.json();
        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        const imageBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
        const ext = image.startsWith('data:image/png') ? 'png' : 'jpg';
        const key = `gallery/${filename || Date.now()}.${ext}`;

        await env.R2.put(key, imageBytes, {
          httpMetadata: { contentType: image.startsWith('data:image/png') ? 'image/png' : 'image/jpeg' },
          customMetadata: metadata || {},
        });

        return json({ ok: true, key }, corsHeaders);
      }

      if (path.startsWith('/api/gallery/') && request.method === 'GET') {
        const key = decodeURIComponent(path.replace('/api/gallery/', ''));
        const obj = await env.R2.get(`gallery/${key}`);
        if (!obj) return json({ ok: false, error: 'No encontrado' }, corsHeaders, 404);

        return new Response(obj.body, {
          headers: {
            'Content-Type': obj.httpMetadata?.contentType || 'image/jpeg',
            ...corsHeaders,
          }
        });
      }

      if (path.startsWith('/api/gallery/') && request.method === 'DELETE') {
        const key = decodeURIComponent(path.replace('/api/gallery/', ''));
        await env.R2.delete(`gallery/${key}`);
        return json({ ok: true }, corsHeaders);
      }

      // ============ GALLERY IMAGE SERVE (for thumbnails) ============
      if (path.startsWith('/img/')) {
        const key = decodeURIComponent(path.replace('/img/', ''));
        const obj = await env.R2.get(key);
        if (!obj) return new Response('Not found', { status: 404 });
        return new Response(obj.body, {
          headers: {
            'Content-Type': obj.httpMetadata?.contentType || 'image/jpeg',
            'Cache-Control': 'public, max-age=86400',
            ...corsHeaders,
          }
        });
      }

      return new Response('Not Found', { status: 404, headers: corsHeaders });

    } catch (err) {
      console.error('Worker error:', err);
      return json({ ok: false, error: err.message }, corsHeaders, 500);
    }
  }
};

function json(data, corsHeaders, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}
