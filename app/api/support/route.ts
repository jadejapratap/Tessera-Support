import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = ['image/', 'video/mp4', 'video/webm', 'application/pdf'];

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export async function POST(request: Request) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SUPPORT_EMAIL, FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SUPPORT_EMAIL) {
    return NextResponse.json(
      { error: 'The support form is not set up yet. Please try again later.' },
      { status: 500 }
    );
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Spam trap: pretend it worked.
  if (clean(data.get('website'), 200)) return NextResponse.json({ ok: true });

  const name = clean(data.get('name'), 120);
  const email = clean(data.get('email'), 200);
  const store = clean(data.get('store'), 200);
  const subject = clean(data.get('subject'), 150);
  const version = clean(data.get('version'), 40);
  const problem = clean(data.get('problem'), 5000);

  if (!name || !email || !store || !problem) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const attachments: { filename: string; content: Buffer; contentType: string }[] = [];
  const file = data.get('attachment');
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'The file is larger than 4 MB.' }, { status: 400 });
    }
    if (!ALLOWED_TYPES.some((type) => file.type.startsWith(type))) {
      return NextResponse.json({ error: 'Please attach an image, a short video or a PDF.' }, { status: 400 });
    }
    attachments.push({
      filename: file.name.replace(/[^\w.\- ]/g, '_').slice(0, 100) || 'attachment',
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type
    });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: (Number(SMTP_PORT) || 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  const from = FROM_EMAIL || SMTP_USER;
  const title = subject || 'Support request';

  try {
    // The request, sent to the support inbox. Replying goes straight to the merchant.
    await transporter.sendMail({
      from: `"${site.name} support form" <${from}>`,
      to: SUPPORT_EMAIL,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[${site.name} support] ${title}`,
      text: `Name: ${name}\nEmail: ${email}\nStore: ${store}\nTheme version: ${version || '-'}\n\n${problem}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Store:</strong> ${escapeHtml(store)}<br><strong>Theme version:</strong> ${escapeHtml(version || '-')}</p><p>${escapeHtml(problem).replace(/\n/g, '<br>')}</p>`,
      attachments
    });

    // The automatic reply to the merchant.
    await transporter.sendMail({
      from: `"${site.name} support" <${from}>`,
      to: email,
      subject: `We received your ${site.name} support request`,
      text: `Hi ${name},\n\nThanks for contacting ${site.name} support. We received your request and will reply within ${site.replyHours}.\n\nYour message:\n${problem}\n\n${site.name} support`
    });
  } catch {
    return NextResponse.json({ error: 'We could not send your request. Please try again later.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
