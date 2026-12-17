import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { inquiryTypes, labels, validate, type ContactPayload } from "@/lib/contact";

export const runtime = "nodejs";

/**
 * Sends contact / event requests by email through Gmail SMTP.
 * Required Vercel env vars:
 *   GMAIL_USER          the Gmail address that sends the mail
 *   GMAIL_APP_PASSWORD  a Google "app password" for that account
 *   CONTACT_TO          where requests go (defaults to GMAIL_USER)
 */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.company) return NextResponse.json({ ok: true });

  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO || user;
  if (!user || !pass || !to) {
    return NextResponse.json(
      { ok: false, error: "The form isn’t connected to email yet." },
      { status: 503 }
    );
  }

  const inquiryLabel = inquiryTypes.find((t) => t.id === body.inquiry)?.label ?? body.inquiry ?? "";
  const rows = (Object.keys(labels) as (keyof ContactPayload)[])
    .filter((k) => k !== "company")
    .map((k) => {
      let v = body[k];
      if (k === "inquiry") v = inquiryLabel;
      const text = Array.isArray(v) ? v.join(", ") : (v ?? "").toString().trim();
      return [labels[k], text] as const;
    })
    .filter(([, v]) => v);

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;border:2px solid #1f4a2e;border-radius:16px;overflow:hidden">
    <div style="background:#f7a8c8;padding:16px 20px;color:#1f4a2e"><h2 style="margin:0">New request — ${esc(inquiryLabel)}</h2></div>
    <table style="width:100%;border-collapse:collapse;background:#fbf3e4">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:10px 16px;font-weight:bold;color:#1f4a2e;vertical-align:top;width:170px;border-bottom:1px solid #ead9bd">${esc(k)}</td><td style="padding:10px 16px;border-bottom:1px solid #ead9bd;white-space:pre-wrap">${esc(v)}</td></tr>`
        )
        .join("")}
    </table>
    <p style="padding:12px 20px;margin:0;font-size:12px;color:#555">Sent from the Pink Sugar Coffee website. Reply to this email to answer ${esc(body.name!)} directly.</p>
  </div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `"Pink Sugar Coffee Website" <${user}>`,
      to,
      replyTo: `"${body.name!.replace(/"/g, "")}" <${body.email!.trim()}>`,
      subject: `☕ ${inquiryLabel}${body.eventDate ? ` · ${body.eventDate}` : ""} — ${body.name}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact mail failed", err);
    return NextResponse.json({ ok: false, error: "Email couldn’t be sent right now." }, { status: 502 });
  }
}
