// ── Joyería Command Center Worker ──
// Serves static assets + proxies OpenAI API calls (keeps API key server-side)

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...SECURITY_HEADERS },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // ── API Routes ──
    if (path.startsWith('/api/')) {

      // Store/retrieve settings (uses a simple KV-like approach via env vars or headers)
      // For now, settings are stored client-side in localStorage
      // The worker just proxies OpenAI calls securely

      // ── OpenAI: Remove Background ──
      if (path === '/api/remove-bg' && request.method === 'POST') {
        try {
          const { image, apiKey, model, prompt } = await request.json();
          if (!apiKey) return json({ ok: false, error: 'API Key requerida' }, 400);

          const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
          const imageBytes = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));

          const formData = new FormData();
          formData.append('model', model || 'gpt-image-1');
          formData.append('image', new Blob([imageBytes], { type: 'image/png' }), 'photo.png');
          formData.append('prompt', prompt || 'Remove the background completely from this product photo. Keep only the product with all details, reflections and textures preserved. Place on pure white background. Professional e-commerce quality.');
          formData.append('size', '1024x1024');
          formData.append('response_format', 'b64_json');

          const resp = await fetch('https://api.openai.com/v1/images/edits', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${apiKey}` },
            body: formData,
          });

          if (!resp.ok) {
            const err = await resp.json().catch(() => ({}));
            return json({ ok: false, error: err.error?.message || `OpenAI error ${resp.status}` }, resp.status);
          }

          const result = await resp.json();
          const b64 = result.data?.[0]?.b64_json;
          if (!b64) return json({ ok: false, error: 'OpenAI no devolvió imagen' }, 500);

          return json({ ok: true, image: `data:image/png;base64,${b64}` });
        } catch (e) {
          return json({ ok: false, error: e.message }, 500);
        }
      }

      // ── OpenAI: Generate SEO Text ──
      if (path === '/api/seo' && request.method === 'POST') {
        try {
          const { image, apiKey, businessName } = await request.json();
          if (!apiKey) return json({ ok: false, error: 'API Key requerida' }, 400);

          const name = businessName || 'Joyería';

          const resp = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'gpt-4o-mini',
              messages: [{
                role: 'user',
                content: [
                  {
                    type: 'text',
                    text: `Eres experto en SEO y marketing para joyerías y bisutería. Analiza esta foto de producto de "${name}" y genera:\n1. description: Descripción atractiva para Instagram (2-3 líneas, con emojis, en español)\n2. hashtags: 15-20 hashtags relevantes español/inglés (formato #joyeria)\n3. altText: Texto alternativo SEO web (descriptivo, español, 1 línea)\n4. filename: Nombre archivo SEO-friendly (sin extensión, formato producto-material-detalle)\n5. title: Título corto catálogo (1 línea)\nResponde SOLO JSON válido con esas 5 claves.`
                  },
                  { type: 'image_url', image_url: { url: image, detail: 'low' } }
                ]
              }],
              max_tokens: 500,
              temperature: 0.7,
            }),
          });

          if (!resp.ok) {
            const err = await resp.json().catch(() => ({}));
            return json({ ok: false, error: err.error?.message || `OpenAI error ${resp.status}` }, resp.status);
          }

          const result = await resp.json();
          const content = result.choices?.[0]?.message?.content || '';
          const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

          let seo;
          try { seo = JSON.parse(cleaned); }
          catch (e) { seo = { description: content, hashtags: '', altText: '', filename: 'producto', title: '' }; }

          return json({ ok: true, seo });
        } catch (e) {
          return json({ ok: false, error: e.message }, 500);
        }
      }

      // ── Health check ──
      if (path === '/api/health') {
        return json({ ok: true, ts: Date.now() });
      }

      return json({ error: 'Not found' }, 404);
    }

    // ── Serve static assets ──
    return env.ASSETS.fetch(request);
  }
};
