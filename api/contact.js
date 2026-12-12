import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const ALLOWED_SERVICES = new Set([
  'Digital Marketing',
  'Website Development',
  'E-commerce Development',
  'Web Application Development',
  'Other',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,30}$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  // Prune expired entries periodically to prevent unbounded memory growth
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, fresh);
      }
    }
  }

  const recent = (rateLimitStore.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function stripHeaderBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validatePayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }

  // Honeypot check: silent success so automated bots do not retry
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { spam: true };
  }

  const fullName = stripHeaderBreaks(body.fullName);
  const email = stripHeaderBreaks(body.email).toLowerCase();
  const phone = stripHeaderBreaks(body.phone);
  const service = stripHeaderBreaks(body.service);
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = {};

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (2 to 120 characters).';
  }
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = 'Please select a valid service.';
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = 'Please enter your project details (10 to 5000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      fullName,
      email,
      phone,
      service,
      message,
    },
  };
}

function buildEmailHtml({ fullName, email, phone, service, message }) {
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = phone ? escapeHtml(phone) : 'Not provided';
  const safeService = escapeHtml(service);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background-color:#F5F8FC;font-family:Montserrat,'Segoe UI',Arial,sans-serif;color:#33475B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="background:#0A2540;padding:24px 28px;border-bottom:4px solid #0A9BFF;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#0A9BFF;font-weight:700;">New Website Enquiry</p>
        <h1 style="margin:6px 0 0;font-size:20px;color:#FFFFFF;font-weight:700;">AVANDRA TECHNOLOGIES</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;width:150px;font-size:13px;font-weight:600;color:#0A2540;">Full Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:14px;color:#33475B;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:13px;font-weight:600;color:#0A2540;">Email Address</td>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#0A9BFF;text-decoration:none;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:13px;font-weight:600;color:#0A2540;">Phone Number</td>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:14px;color:#33475B;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:13px;font-weight:600;color:#0A2540;">Service Interest</td>
            <td style="padding:10px 0;border-bottom:1px solid #EEF2F7;font-size:14px;font-weight:600;color:#0A2540;">${safeService}</td>
          </tr>
        </table>
        <div style="margin-top:20px;padding:16px 18px;background:#F5F8FC;border-radius:8px;border-left:3px solid #0A9BFF;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;color:#0A2540;">Project Details</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#33475B;">${safeMessage}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px;background:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">
        Reply directly to this email to respond to ${safeName} (${safeEmail}).
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function saveEnquiryToSupabase({ fullName, email, phone, service, message }) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project-ref')) {
    return { configured: false, saved: false };
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { error } = await supabase.from('enquiries').insert({
      full_name: fullName,
      email,
      phone: phone || null,
      service,
      message,
    });

    if (error) {
      console.error('Supabase insert error:', error.code || error.message || 'unknown');
      return { configured: true, saved: false };
    }

    return { configured: true, saved: true };
  } catch (err) {
    console.error('Supabase unexpected error:', err instanceof Error ? err.message : 'unknown');
    return { configured: true, saved: false };
  }
}

async function sendEnquiryEmail({ fullName, email, phone, service, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 're_your_api_key_here') {
    return { configured: false, sent: false };
  }

  const contactEmail = process.env.CONTACT_EMAIL || 'admin@avandraengineering.com';
  const fromEmail = process.env.FROM_EMAIL || 'Avandra Technologies <onboarding@resend.dev>';

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [contactEmail],
      replyTo: email,
      subject: `New Enquiry: ${service} — ${fullName}`,
      html: buildEmailHtml({ fullName, email, phone, service, message }),
      text: [
        'New Website Enquiry — AVANDRA TECHNOLOGIES',
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Service Interested In: ${service}`,
        '',
        'Project Details:',
        message,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend API returned an error:', error.name || 'unknown_error');
      return { configured: true, sent: false };
    }

    return { configured: true, sent: true };
  } catch (err) {
    console.error('Resend unexpected error:', err instanceof Error ? err.message : 'unknown');
    return { configured: true, sent: false };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many enquiries sent from this connection. Please wait a few minutes and try again.',
    });
  }

  let parsedBody = req.body;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  }

  const validation = validatePayload(parsedBody);
  if (validation.spam) {
    return res.status(200).json({ ok: true, message: 'Thank you for your enquiry.' });
  }
  if (validation.error || validation.errors) {
    return res.status(400).json({
      error: validation.error || 'Please review the highlighted form fields.',
      fields: validation.errors || {},
    });
  }

  const supabaseResult = await saveEnquiryToSupabase(validation.data);
  const emailResult = await sendEnquiryEmail(validation.data);

  if (!supabaseResult.configured && !emailResult.configured) {
    console.error('Contact API misconfigured: neither Supabase nor Resend credentials are set');
    return res.status(500).json({
      error: 'Our enquiry service is temporarily unavailable. Please contact us directly by email.',
    });
  }

  if (supabaseResult.saved || emailResult.sent) {
    return res.status(200).json({
      ok: true,
      message: 'Thank you! Your enquiry has been received and our team will get back to you soon.',
    });
  }

  return res.status(502).json({
    error: 'We could not save or deliver your enquiry right now. Please try again shortly or email us directly.',
  });
}
