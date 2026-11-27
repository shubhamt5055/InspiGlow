import type { APIRoute } from 'astro';
import { insertContact } from '../../lib/db';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const contentType = request.headers.get('content-type') || '';
    let name = '';
    let email = '';
    let phone = '';
    let subject = '';
    let message = '';
    let recaptchaToken = '';

    if (contentType.includes('application/json')) {
      const data = await request.json();
      name = (data.name || '').trim();
      email = (data.email || '').trim();
      phone = (data.phone || '').trim();
      subject = (data.subject || '').trim();
      message = (data.message || '').trim();
      recaptchaToken = (data.recaptcha || '').trim();
    } else {
      const formData = await request.formData();
      name = String(formData.get('name') || '').trim();
      email = String(formData.get('email') || '').trim();
      phone = String(formData.get('phone') || '').trim();
      subject = String(formData.get('subject') || '').trim();
      message = String(formData.get('message') || '').trim();
      recaptchaToken = String(formData.get('recaptcha') || '').trim();
    }

    // Validation
    if (!name || name.length < 2) {
      return new Response(JSON.stringify({ status: 'error', message: 'Name must be at least 2 characters.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ status: 'error', message: 'Please enter a valid email address.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!phone || phone.length < 10) {
      return new Response(JSON.stringify({ status: 'error', message: 'Phone number must be at least 10 digits.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!subject || subject.length < 3) {
      return new Response(JSON.stringify({ status: 'error', message: 'Subject must be at least 3 characters.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!message || message.length < 10) {
      return new Response(JSON.stringify({ status: 'error', message: 'Message must be at least 10 characters.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Optional reCAPTCHA verification if token provided
    if (recaptchaToken) {
      const urlHost = new URL(request.url).hostname;
      const isProd = urlHost === 'inspiglow.com' || urlHost === 'www.inspiglow.com';
      const secret = isProd 
        ? '6Lc0UjUsAAAAAAYp_Y6rPUcgwUNtSjfdDnv_5lx4' 
        : '6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe';
      try {
        const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ secret, response: recaptchaToken })
        });
        const verifyJson = await verifyRes.json() as any;
        if (!verifyJson.success) {
          console.warn('reCAPTCHA failed validation', verifyJson);
        }
      } catch (err) {
        console.warn('reCAPTCHA verification error:', err);
      }
    }

    await insertContact({ name, email, phone, subject, message });

    return new Response(JSON.stringify({
      status: 'success',
      message: 'Thank you for your message! We will get back to you soon.'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Contact form error:', error);
    return new Response(JSON.stringify({
      status: 'error',
      message: error?.message || 'Server error processing contact form.'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
