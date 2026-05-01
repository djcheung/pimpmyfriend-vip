export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const contentType = request.headers.get('content-type') || '';
    let email = '';

    if (contentType.includes('application/json')) {
      const body = await request.json();
      email = String(body.email || '').trim().toLowerCase();
    } else {
      const form = await request.formData();
      email = String(form.get('email') || '').trim().toLowerCase();
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const now = new Date().toISOString();
    const key = `waitlist:${email}`;
    const existing = await env.WAITLIST.get(key, 'json');

    await env.WAITLIST.put(key, JSON.stringify({
      email,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      source: 'pimpmyfriend.vip',
      userAgent: request.headers.get('user-agent') || '',
      ipCountry: request.cf?.country || ''
    }));

    return json({ ok: true, message: "You're on the list. We'll email you when invites open." });
  } catch (error) {
    return json({ ok: false, error: 'Something went wrong. Please try again.' }, 500);
  }
}

export async function onRequestGet() {
  return json({ ok: true, service: 'PimpMyFriend waitlist API' });
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });
}
